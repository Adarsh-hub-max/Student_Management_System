import { Router } from 'express';
import { createCourse, deleteCourse, listCourses, updateCourse } from '../controllers/courseController.js';
import { asyncHandler } from '../utils/asyncHandler.js';

const router = Router();
router.route('/').get(asyncHandler(listCourses)).post(asyncHandler(createCourse));
router.route('/:id').put(asyncHandler(updateCourse)).delete(asyncHandler(deleteCourse));
export default router;
