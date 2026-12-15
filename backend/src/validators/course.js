import { requiredString } from '../utils/validation.js';
import { HttpError } from '../utils/httpError.js';

export function validateCourse(body = {}) {
  const fees = Number(body.fees);
  if (!Number.isFinite(fees) || fees < 0) throw new HttpError(400, 'Course fees must be a non-negative number.');
  return {
    courseName: requiredString(body.courseName, 'Course name'),
    courseCode: requiredString(body.courseCode, 'Course code', 20).toUpperCase(),
    description: typeof body.description === 'string' ? body.description.trim().slice(0, 2000) : '',
    duration: requiredString(body.duration, 'Duration', 80),
    fees
  };
}
