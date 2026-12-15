import test from 'node:test';
import assert from 'node:assert/strict';
import { validateCourse } from '../src/validators/course.js';
import { validateStudent } from '../src/validators/student.js';
import { validateLogin } from '../src/validators/auth.js';

test('course validation normalizes course codes and rejects negative fees', () => {
  assert.equal(validateCourse({ courseName: 'Design', courseCode: 'des1', duration: '1 year', fees: 0 }).courseCode, 'DES1');
  assert.throws(() => validateCourse({ courseName: 'Design', courseCode: 'DES1', duration: '1 year', fees: -1 }), /non-negative/);
});

test('student validation rejects malformed email, phone, and course id', () => {
  const validStudent = {
    studentId: 'S1', name: 'Student', email: 'student@example.edu', phone: '+1 555 123 4567', gender: 'Female',
    dateOfBirth: '2000-01-01', address: 'Somewhere', course: '507f1f77bcf86cd799439011',
    admissionDate: '2024-01-01'
  };
  assert.throws(() => validateStudent({ ...validStudent, email: 'bad' }), /valid email/);
  assert.throws(() => validateStudent({ ...validStudent, phone: '123' }), /valid phone/);
  assert.throws(() => validateStudent({ ...validStudent, course: 'not-an-object-id' }), /Invalid record ID/);
});

test('login validation requires a well-formed email and password', () => {
  assert.deepEqual(validateLogin({ email: 'ADMIN@example.com', password: 'a-password' }), {
    email: 'admin@example.com', password: 'a-password'
  });
  assert.throws(() => validateLogin({ email: 'nope', password: 'anything' }), /valid email/);
  assert.throws(() => validateLogin({ email: 'admin@example.com', password: 'x'.repeat(73) }), /72 bytes/);
});
