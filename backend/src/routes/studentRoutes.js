import { Router } from 'express';
import { createStudent, deleteStudent, getStudent, listStudents, updateStudent } from '../controllers/studentController.js';
import { asyncHandler } from '../utils/asyncHandler.js';

const router = Router();
router.route('/').get(asyncHandler(listStudents)).post(asyncHandler(createStudent));
router.route('/:id').get(asyncHandler(getStudent)).put(asyncHandler(updateStudent)).delete(asyncHandler(deleteStudent));
export default router;
