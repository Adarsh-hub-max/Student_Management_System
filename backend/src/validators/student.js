import { validDate, validEmail, validPhone, requiredString, validateObjectId } from '../utils/validation.js';
import { HttpError } from '../utils/httpError.js';

const genders = ['Female', 'Male', 'Non-binary', 'Prefer not to say'];

export function validateStudent(body = {}) {
  if (!genders.includes(body.gender)) throw new HttpError(400, 'Select a valid gender.');
  validateObjectId(body.course);
  const dateOfBirth = validDate(body.dateOfBirth, 'Date of birth');
  if (dateOfBirth >= new Date()) throw new HttpError(400, 'Date of birth must be in the past.');
  return {
    studentId: requiredString(body.studentId, 'Student ID', 30).toUpperCase(),
    name: requiredString(body.name, 'Name'),
    email: validEmail(body.email),
    phone: validPhone(body.phone),
    gender: body.gender,
    dateOfBirth,
    address: requiredString(body.address, 'Address', 500),
    course: body.course,
    admissionDate: validDate(body.admissionDate, 'Admission date')
  };
}
