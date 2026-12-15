# API Documentation

Base URL in development: `/api` through the Vite development proxy, which forwards requests to `http://127.0.0.1:5000`. JSON request bodies are required where indicated. Browser authentication is an HTTP-only cookie (`sms_token`); do not store the JWT in local storage.

## Response formats

Success:

```json
{ "success": true, "message": "Optional message", "data": {} }
```

Error:

```json
{ "success": false, "message": "Human-readable explanation" }
```

Validation errors may include a `details` array. Common status codes are `400` invalid input, `401` missing/invalid session, `403` forbidden setup, `404` missing record/route, `409` duplicate or conflicting data, `429` rate limit, and `500` unexpected server/database error.

## Authentication

### `POST /auth/register`

Creates an administrator account. On the login page, choose **Create an admin account**, then provide the private registration key configured by the system owner. The backend must have `ADMIN_SETUP_KEY` configured. The frontend sends the key in `x-admin-setup-key`. Registration returns `403` if the key is wrong; it returns `503` if registration is disabled. Each administrator has full access, so share this key only with trusted people.

```json
{ "name": "Campus Administrator", "email": "admin@example.edu", "password": "a-long-password" }
```

Passwords must contain at least 10 characters and no more than 72 UTF-8 bytes (bcrypt's input limit); they are hashed with bcrypt. On success, sets an HTTP-only, SameSite strict cookie and returns the new user without its password.

### `GET /auth/setup-status`

Returns `{ "success": true, "data": { "registrationAvailable": true } }` when `ADMIN_SETUP_KEY` is configured. The login page uses this to show the registration option. It does not expose the key.

### `POST /auth/login`

Body: `{ "email": "admin@example.edu", "password": "a-long-password" }`. Sets the session cookie. Incorrect credentials return the same `401` message regardless of whether the email exists.

### `GET /auth/me`

Requires a valid session cookie. Returns the current admin's `id`, `name`, and `email`.

### `POST /auth/logout`

Clears the session cookie.

## Students (all require authentication)

### `GET /students`

Query parameters:

| Parameter | Default | Description |
|---|---:|---|
| `page` | `1` | Positive page number. |
| `limit` | `10` | Page size, capped at 100. |
| `search` | — | Case-insensitive match against name or student ID. |
| `course` | — | Filter by a course MongoDB ObjectId. |

Returns `data.students` with populated `course` (`courseName`, `courseCode`, `duration`, `fees`) and `data.pagination` (`page`, `limit`, `total`, `pages`).

### `POST /students`

Required JSON fields: `studentId`, `name`, `email`, `phone`, `gender`, `dateOfBirth`, `address`, `course`, and `admissionDate`. Gender is `Female`, `Male`, `Non-binary`, or `Prefer not to say`. Email and student ID are unique; course must exist. Returns `201` and the populated student.

### `GET /students/:id`

Returns one student with its course populated. Invalid ObjectIds return `400`; missing students return `404`.

### `PUT /students/:id`

Requires the same complete body as create; validation and duplicate checks apply. Returns the updated, populated student.

### `DELETE /students/:id`

Deletes one student. Returns `404` if no record exists.

## Courses (all require authentication)

### `GET /courses`

Returns courses sorted by name.

### `POST /courses`

Required JSON fields: `courseName`, `courseCode`, `duration`, and non-negative numeric `fees`. `description` is optional (maximum 2,000 characters). Course code is unique and normalized to uppercase. Returns `201`.

### `PUT /courses/:id`

Requires the same fields as create and updates the matching course.

### `DELETE /courses/:id`

Returns `409` if students reference the course, `404` if the course does not exist, or deletes the unused course.

## Dashboard

### `GET /dashboard/stats`

Requires authentication. Returns live MongoDB counts for students and courses, the five most recently added students with course details, and student counts for every course (including zero-enrollment courses).

## Health

### `GET /health`

Unauthenticated API liveness check. The server only starts listening after its initial MongoDB connection succeeds.
