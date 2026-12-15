import Course from '../models/Course.js';
import Student from '../models/Student.js';
import { HttpError } from '../utils/httpError.js';
import { validateObjectId } from '../utils/validation.js';
import { validateCourse } from '../validators/course.js';

export async function listCourses(req, res) {
  const courses = await Course.find().sort({ courseName: 1 });
  res.json({ success: true, data: { courses } });
}

export async function createCourse(req, res) {
  const course = await Course.create(validateCourse(req.body));
  res.status(201).json({ success: true, message: 'Course added successfully.', data: { course } });
}

export async function updateCourse(req, res) {
  validateObjectId(req.params.id);
  const course = await Course.findByIdAndUpdate(req.params.id, validateCourse(req.body), { returnDocument: 'after', runValidators: true });
  if (!course) throw new HttpError(404, 'Course not found.');
  res.json({ success: true, message: 'Course updated successfully.', data: { course } });
}

export async function deleteCourse(req, res) {
  validateObjectId(req.params.id);
  if (!(await Course.exists({ _id: req.params.id }))) throw new HttpError(404, 'Course not found.');
  if (await Student.exists({ course: req.params.id })) {
    throw new HttpError(409, 'This course has enrolled students. Reassign or remove those students before deleting it.');
  }
  await Course.findByIdAndDelete(req.params.id);
  res.json({ success: true, message: 'Course deleted successfully.' });
}
