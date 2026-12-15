import Course from '../models/Course.js';
import Student from '../models/Student.js';

export async function getDashboardStats(req, res) {
  const [totalStudents, totalCourses, recentStudents, courseCounts] = await Promise.all([
    Student.countDocuments(),
    Course.countDocuments(),
    Student.find().populate('course', 'courseName courseCode').sort({ createdAt: -1 }).limit(5).select('studentId name email createdAt course'),
    Student.aggregate([{ $group: { _id: '$course', students: { $sum: 1 } } }, { $sort: { students: -1 } }])
  ]);
  const courses = await Course.find().select('courseName courseCode');
  const countMap = new Map(courseCounts.map((item) => [String(item._id), item.students]));
  const courseStats = courses.map((course) => ({
    courseName: course.courseName,
    courseCode: course.courseCode,
    students: countMap.get(course.id) || 0
  }));
  res.json({ success: true, data: { totalStudents, totalCourses, recentStudents, courseStats } });
}
