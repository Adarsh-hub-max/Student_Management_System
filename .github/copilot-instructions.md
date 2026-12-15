# Campusly Repository Guide

## Project Shape

- npm workspaces split this MERN application into `frontend/` and `backend/`.
- The frontend is React 18 + Vite, served at `http://localhost:5173`.
- The backend is Express 4 + Mongoose, served at `http://localhost:5000`.
- MongoDB is the shared persistence layer. Local development uses `MONGODB_URI`; tests use `mongodb-memory-server` and never the configured application database.
- Node.js 20.19 or newer is required.

## Setup and Commands

Install the workspaces from the repository root:

```sh
npm install
```

Backend and frontend environment files are based on `backend/.env.example` and `frontend/.env.example`. Create local `.env` files before starting them; do not commit real secrets. The backend requires a JWT secret of at least 32 characters. `JWT_EXPIRES_IN` defaults to `1d`, and `ADMIN_SETUP_KEY` controls one-time bootstrap registration.

Run the application in two terminals:

```sh
npm run dev:backend
npm run dev:frontend
```

Other root commands:

```sh
npm run build:frontend
npm run test:backend
npm run start:backend
```

There is no lint script and no frontend test suite.

Run one backend test file directly:

```sh
cd backend
node --test tests/validation.test.js
node --test tests/api.test.js
```

The API suite downloads a MongoDB binary through `mongodb-memory-server` when one is not already cached.

## Architecture

### Frontend

- `frontend/src/main.jsx` installs `BrowserRouter` and `AuthProvider`.
- `frontend/src/App.jsx` owns the route table. `/` is the dashboard, while student and course CRUD routes are nested under the authenticated `Shell`.
- `frontend/src/routes/ProtectedRoute.jsx` gates application routes using `AuthContext`; `frontend/src/context/AuthContext.jsx` restores the current user through `/api/auth/me` and exposes login, registration, and logout operations.
- `frontend/src/services/api.js` creates the shared Axios client. It uses `VITE_API_URL` when set, otherwise `/api`, and always sends cookies.
- Vite proxies `/api` to `http://127.0.0.1:5000` for local development. The backend CORS configuration also accepts `CLIENT_ORIGIN`.

### Backend

- `backend/src/server.js` loads environment variables, validates `JWT_SECRET`, connects MongoDB, and starts the HTTP server.
- `backend/src/app.js` composes Express middleware and mounts `/api/auth`, `/api/students`, `/api/courses`, and `/api/dashboard`.
- The normal request path is route -> controller -> validator/model. Routes wrap controller promises with `asyncHandler`; `HttpError` carries expected status and message data to the centralized error handler.
- `backend/src/middleware/auth.js` authenticates the `sms_token` HTTP-only cookie, verifies the JWT, loads the user, and assigns it to `req.user`. Student, course, and dashboard routes use `requireAuth`.
- Mongoose models define the `User`, `Student`, and `Course` collections and their relationships. `Student.course` references `Course`.
- `backend/src/controllers/dashboardController.js` combines counts, recent students, and per-course enrollment aggregation.

### API Response Pattern

API success responses generally use:

```js
{ success: true, message?, data? }
```

Errors use:

```js
{ success: false, message, details? }
```

Preserve the existing status mappings: malformed ObjectIds are `400`, missing records are `404`, duplicates are `409`, and unauthenticated requests are `401`.

## Repository Conventions

- Use ES modules (`type: "module"` in both workspace package files) and include `.js`/`.jsx` extensions in source imports where this codebase already does so.
- Keep route registration thin. Add request-time validation in `backend/src/validators/`, controller logic in `backend/src/controllers/`, and Mongoose structure in `backend/src/models/`.
- Throw `HttpError` for intentional HTTP failures instead of constructing ad hoc responses in controllers.
- Wrap async route handlers with `asyncHandler`; the centralized `errorHandler` converts Mongoose validation, duplicate-key, cast, and unexpected errors.
- Student and course identifiers that are exposed as codes should be normalized at validation boundaries: student IDs and course codes become uppercase, course fees remain non-negative, and student/course uniqueness is enforced by both Mongoose and duplicate handling.
- Student data is populated with course summary fields for list/detail/create/update responses. When changing enrollment-related queries or deletes, preserve the course enrollment safeguards.
- Authentication is cookie-based, not bearer-header-based. Frontend API calls must keep `withCredentials: true`; logout must clear `sms_token`.
- Course deletion is intentionally blocked when any student references the course. Reassign or delete enrolled students before allowing course removal.
- Backend tests use Node's built-in test runner, Supertest, and an isolated in-memory MongoDB. API test state is shared in `backend/tests/api.test.js`, so preserve test ordering and cleanup behavior when extending that file.
