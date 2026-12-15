import test, { before, after } from 'node:test';
import assert from 'node:assert/strict';
import mongoose from 'mongoose';
import { MongoMemoryServer } from 'mongodb-memory-server';
import request from 'supertest';

process.env.JWT_SECRET = 'test-secret-with-more-than-thirty-two-characters';
process.env.JWT_EXPIRES_IN = '1h';
process.env.ADMIN_SETUP_KEY = 'test-admin-setup-key';
process.env.CLIENT_ORIGIN = 'http://localhost:5173';
process.env.NODE_ENV = 'test';

const mongo = await MongoMemoryServer.create();
await mongoose.connect(mongo.getUri());
const { default: app } = await import('../src/app.js');
const client = request.agent(app);
let courseId;
let studentId;
let adminEmail;
let adminName;

before(async () => {
  await Promise.all(Object.values(mongoose.models).map((model) => model.init()));
});

after(async () => {
  await mongoose.disconnect();
  await mongo.stop();
});

test('allows only one first admin registration and reports setup status', async () => {
  const unauthorized = await request(app).get('/api/students');
  assert.equal(unauthorized.status, 401);

  const setupStatus = await request(app).get('/api/auth/setup-status');
  assert.equal(setupStatus.status, 200);
  assert.equal(setupStatus.body.data.registrationAvailable, true);

  const wrongKey = await request(app).post('/api/auth/register')
    .set('x-admin-setup-key', 'wrong-key')
    .send({ name: 'Admin', email: 'admin@example.edu', password: 'a-long-test-password' });
  assert.equal(wrongKey.status, 403);

  const registrations = await Promise.all([
    request(app).post('/api/auth/register')
      .set('x-admin-setup-key', process.env.ADMIN_SETUP_KEY)
      .send({ name: 'Campus Admin', email: 'admin@example.edu', password: 'a-long-test-password' }),
    request(app).post('/api/auth/register')
      .set('x-admin-setup-key', process.env.ADMIN_SETUP_KEY)
      .send({ name: 'Concurrent Admin', email: 'concurrent@example.edu', password: 'a-long-test-password' })
  ]);
  const successfulRegistrations = registrations.filter((response) => response.status === 201);
  const rejectedRegistrations = registrations.filter((response) => [403, 409].includes(response.status));
  assert.equal(successfulRegistrations.length, 1);
  assert.equal(rejectedRegistrations.length, 1);

  adminEmail = successfulRegistrations[0].body.data.user.email;
  adminName = successfulRegistrations[0].body.data.user.name;
  assert.equal(JSON.stringify(successfulRegistrations[0].body).includes('a-long-test-password'), false);
  assert.equal(await mongoose.model('User').countDocuments({}), 1);

  const unavailableSetupStatus = await request(app).get('/api/auth/setup-status');
  assert.equal(unavailableSetupStatus.body.data.registrationAvailable, false);

  const subsequentRegistration = await request(app).post('/api/auth/register')
    .set('x-admin-setup-key', process.env.ADMIN_SETUP_KEY)
    .send({ name: 'Another Admin', email: 'other@example.edu', password: 'another-long-password' });
  assert.equal(subsequentRegistration.status, 403);
});

test('handles login errors and returns the authenticated administrator', async () => {
  const invalidLogin = await request(app).post('/api/auth/login')
    .send({ email: adminEmail, password: 'incorrect-password' });
  assert.equal(invalidLogin.status, 401);

  const login = await client.post('/api/auth/login')
    .send({ email: adminEmail, password: 'a-long-test-password' });
  assert.equal(login.status, 200);
  assert.ok(login.headers['set-cookie'].some((cookie) => cookie.startsWith('sms_token=')));

  const me = await client.get('/api/auth/me');
  assert.equal(me.status, 200);
  assert.equal(me.body.data.user.name, adminName);
});

test('creates courses and enforces unique codes and safe deletion', async () => {
  const create = await client.post('/api/courses').send({
    courseName: 'Product Design', courseCode: 'pd-101', description: 'Design foundations',
    duration: '12 weeks', fees: 1200
  });
  assert.equal(create.status, 201);
  assert.equal(create.body.data.course.courseCode, 'PD-101');
  courseId = create.body.data.course._id;

  const duplicate = await client.post('/api/courses').send({
    courseName: 'Other Design', courseCode: 'PD-101', duration: '10 weeks', fees: 1000
  });
  assert.equal(duplicate.status, 409);

  const update = await client.put(`/api/courses/${courseId}`).send({
    courseName: 'Product Design', courseCode: 'PD-101', duration: '14 weeks', fees: 1300
  });
  assert.equal(update.status, 200);
  assert.equal(update.body.data.course.fees, 1300);
});

test('creates, searches, paginates, reads, updates, and deletes students', async () => {
  const body = {
    studentId: 'stu-100', name: 'Taylor Student', email: 'taylor@example.edu',
    phone: '+1 (555) 010-1200', gender: 'Non-binary', dateOfBirth: '2002-06-15',
    address: '12 Campus Way', course: courseId, admissionDate: '2025-01-15'
  };
  const created = await client.post('/api/students').send(body);
  assert.equal(created.status, 201);
  assert.equal(created.body.data.student.studentId, 'STU-100');
  assert.equal(created.body.data.student.course.courseCode, 'PD-101');
  studentId = created.body.data.student._id;

  const duplicateId = await client.post('/api/students').send({ ...body, email: 'different@example.edu' });
  assert.equal(duplicateId.status, 409);
  const duplicateEmail = await client.post('/api/students').send({ ...body, studentId: 'STU-101' });
  assert.equal(duplicateEmail.status, 409);

  const second = await client.post('/api/students').send({
    ...body, studentId: 'STU-101', name: 'Jordan Learner', email: 'jordan@example.edu'
  });
  assert.equal(second.status, 201);

  const search = await client.get('/api/students?search=Taylor&page=1&limit=1');
  assert.equal(search.status, 200);
  assert.equal(search.body.data.pagination.total, 1);
  assert.equal(search.body.data.students[0].name, 'Taylor Student');

  const page = await client.get('/api/students?page=1&limit=1');
  assert.equal(page.body.data.students.length, 1);
  assert.equal(page.body.data.pagination.pages, 2);

  const filtered = await client.get(`/api/students?course=${courseId}`);
  assert.equal(filtered.body.data.pagination.total, 2);

  const detail = await client.get(`/api/students/${studentId}`);
  assert.equal(detail.status, 200);
  assert.equal(detail.body.data.student.course.courseName, 'Product Design');

  const invalidId = await client.get('/api/students/not-an-object-id');
  assert.equal(invalidId.status, 400);
  const missing = await client.get('/api/students/507f1f77bcf86cd799439011');
  assert.equal(missing.status, 404);

  const update = await client.put(`/api/students/${studentId}`).send({ ...body, name: 'Taylor Updated' });
  assert.equal(update.status, 200);
  assert.equal(update.body.data.student.name, 'Taylor Updated');
});

test('returns database-backed dashboard statistics and blocks deleting an assigned course', async () => {
  const dashboard = await client.get('/api/dashboard/stats');
  assert.equal(dashboard.status, 200);
  assert.equal(dashboard.body.data.totalStudents, 2);
  assert.equal(dashboard.body.data.totalCourses, 1);
  assert.equal(dashboard.body.data.courseStats[0].students, 2);
  assert.equal(dashboard.body.data.recentStudents.length, 2);

  const blockedDelete = await client.delete(`/api/courses/${courseId}`);
  assert.equal(blockedDelete.status, 409);

  const deletedStudent = await client.delete(`/api/students/${studentId}`);
  assert.equal(deletedStudent.status, 200);
  const remaining = await client.get('/api/students');
  const otherStudentId = remaining.body.data.students[0]._id;
  assert.equal((await client.delete(`/api/students/${otherStudentId}`)).status, 200);
  assert.equal((await client.delete(`/api/courses/${courseId}`)).status, 200);
});
