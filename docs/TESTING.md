# Testing Guide

## Automated checks

Run from the project root:

```sh
npm run test:backend
npm run build:frontend
```

The backend uses Node's built-in `node:test`, Supertest, and MongoDB Memory Server. The API suite exercises protected access, one-time setup-key admin registration, login and invalid credentials, course creation/update/duplicate handling, student create/read/update/delete, duplicate student identifiers/emails, search, filtering, pagination, ObjectId and missing-record errors, dashboard aggregation, and the course deletion safeguard. Additional unit tests cover email, phone, gender/ObjectId, course fee, code normalization, and login input validation. The frontend production build verifies JSX/module resolution and Vite bundling. MongoDB Memory Server may need to download its MongoDB binary on the first run.

## Local API verification

1. Configure backend and frontend `.env` files using the root README, start MongoDB, then run `npm run dev:backend` and `npm run dev:frontend`.
2. In Postman, initialize the first admin with `POST http://localhost:5000/api/auth/register`, JSON fields `name`, `email`, `password`, and the `x-admin-setup-key` header. Keep cookies enabled. Registration is intentionally one-time.
3. Verify `POST /api/auth/login` with the correct password succeeds and a wrong password returns `401`. Verify `GET /api/auth/me` succeeds with the session cookie and returns `401` without it. Verify the protected student, course, and dashboard paths return `401` without authentication.
4. Create a course with `POST /api/courses`, then a student referencing its returned `_id` with `POST /api/students`. Check `GET /api/students?search=...&course=...&page=1&limit=10`, student detail, update, and delete.
5. Confirm duplicate student ID/email and duplicate course code return `409`; malformed ObjectIds return `400`; missing records return `404`.
6. Confirm deleting a course with an enrolled student returns `409`. Remove/reassign that student and retry to verify safe deletion.
7. Check `GET /api/dashboard/stats` as an admin. Counts and course statistics should reflect the MongoDB records, including courses with zero students.

## Automated integration test scope

The API tests use an isolated ephemeral MongoDB database rather than a developer's configured database. Database outage behavior, administrator-registration races, browser end-to-end tests, and deployment smoke tests are not covered yet. Postman steps above are additional manual test instructions, not evidence that each manual scenario has passed.
