import Student from '../models/Student.js';
import Course from '../models/Course.js';
import { HttpError } from '../utils/httpError.js';
import { parsePage, validateObjectId } from '../utils/validation.js';
import { validateStudent } from '../validators/student.js';

const populateCourse = { path: 'course', select: 'courseName courseCode duration fees' };

export async function listStudents(req, res) {
  const page = parsePage(req.query.page, 1, 1000000);
  const limit = parsePage(req.query.limit, 10, 100);
  const filter = {};
  const search = typeof req.query.search === 'string' ? req.query.search.trim().slice(0, 100) : '';
  const safeSearch = search.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  if (safeSearch) filter.$or = [{ name: { $regex: safeSearch, $options: 'i' } }, { studentId: { $regex: safeSearch, $options: 'i' } }];
  if (req.query.course) {
    validateObjectId(req.query.course);
    filter.course = req.query.course;
  }
  const [students, total] = await Promise.all([
    Student.find(filter).populate(populateCourse).sort({ createdAt: -1 }).skip((page - 1) * limit).limit(limit),
    Student.countDocuments(filter)
  ]);
  res.json({ success: true, data: { students, pagination: { page, limit, total, pages: Math.ceil(total / limit) } } });
}

export async function createStudent(req, res) {
  const input = validateStudent(req.body);
  if (!(await Course.exists({ _id: input.course }))) throw new HttpError(400, 'Selected course does not exist.');
  const student = await Student.create(input);
  await student.populate(populateCourse);
  res.status(201).json({ success: true, message: 'Student added successfully.', data: { student } });
}

export async function getStudent(req, res) {
  validateObjectId(req.params.id);
  const student = await Student.findById(req.params.id).populate(populateCourse);
  if (!student) throw new HttpError(404, 'Student not found.');
  res.json({ success: true, data: { student } });
}

export async function updateStudent(req, res) {
  validateObjectId(req.params.id);
  const input = validateStudent(req.body);
  if (!(await Course.exists({ _id: input.course }))) throw new HttpError(400, 'Selected course does not exist.');
  const student = await Student.findByIdAndUpdate(req.params.id, input, { returnDocument: 'after', runValidators: true }).populate(populateCourse);
  if (!student) throw new HttpError(404, 'Student not found.');
  res.json({ success: true, message: 'Student updated successfully.', data: { student } });
}

export async function deleteStudent(req, res) {
  validateObjectId(req.params.id);
  const student = await Student.findByIdAndDelete(req.params.id);
  if (!student) throw new HttpError(404, 'Student not found.');
  res.json({ success: true, message: 'Student deleted successfully.' });
}
