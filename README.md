# Campusly – Student Management System

Campusly is a full-stack Student Management System developed using the **MERN Stack (MongoDB, Express.js, React.js, and Node.js)**. It provides administrators with a centralized platform to manage student records, maintain academic courses, track student enrollment, and view real-time statistics through a modern web interface.

The application replaces manual spreadsheets and disconnected records with a secure, validated, and responsive management system.

---

## 1. Features and Functionality

### Admin Authentication
- Secure administrator sign-in.
- One-time initial administrator registration protected by a private `ADMIN_SETUP_KEY`.
- Password hashing using `bcryptjs`.
- JWT-based authentication.
- HTTP-only cookie session management.
- Protected frontend workspace routes and backend REST APIs.
- Login rate limiting and HTTP security headers.
- Secure logout functionality.

### Dashboard & Workspace Overview
- Displays total registered students.
- Displays total available courses.
- Shows recently added students.
- Course-wise enrollment statistics.
- Interactive charts powered by Recharts.
- Sidebar navigation across Overview, Students, and Courses.

### Student Management
- Complete CRUD operations:
  - Add new students.
  - View student profiles.
  - Update student details.
  - Delete student records.
- Search students by their details.
- Filter students by course.
- Pagination support.
- Prevents duplicate student IDs and email addresses.
- Links each student to their enrolled course.

### Course Management
- Complete CRUD operations for academic courses.
- Manage course name, course code, duration, fees, and description.
- Browse enrolled students directly from each course card.
- Edit and delete course records.
- Prevents deletion of courses that currently have students assigned.

### Validation, Error Handling & Responsive UI
- Input validation and duplicate checks.
- MongoDB ObjectId validation.
- Centralized JSON error handling.
- Responsive user interface.
- Modern navigation, forms, and interactive components.

---

## 2. Technologies Used

### Frontend

| Technology | Purpose |
|---|---|
| HTML5 & CSS3 | Page structure, styling, and responsive layouts |
| JavaScript | Application logic |
| React.js 18 | Interactive UI components and state management |
| Vite | Frontend development server and bundler |
| React Router DOM | Client-side routing and protected views |
| Axios | HTTP client for backend API requests |
| Recharts | Interactive dashboard charts |
| Lucide React | UI icons and visual indicators |

### Backend & Database

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime |
| Express.js | REST API server |
| Mongoose | MongoDB schemas, validation, and references |
| MongoDB | NoSQL database |
| JWT | Authentication and authorization |
| bcryptjs | Password hashing |
| Helmet | HTTP security headers |
| CORS | Cross-origin configuration |
| MongoDB Memory Server | Isolated in-memory database for automated tests |

### Development & Testing Tools

| Tool | Purpose |
|---|---|
| Visual Studio Code | Code editor |
| Git & GitHub | Version control and source hosting |
| Postman | Manual REST API testing |
| Node.js Test Runner | Automated backend testing |
| Supertest | API integration testing |
| GitHub Copilot | AI-assisted coding |
| Code0 by Frigga Cloud Lab | AI-assisted repository navigation, planning, debugging, and code improvements |

---

## 3. Application Architecture

Campusly follows a modular client-server architecture.

### Frontend (`frontend/`)
- React single-page application.
- Handles navigation, forms, authentication state, and UI rendering.
- Communicates with the backend using Axios over HTTP.

### Backend (`backend/`)
- Express REST API.
- Manages authentication, request validation, business logic, and error handling.
- Handles Mongoose database queries for Users, Students, and Courses.

### Database (MongoDB)
Stores:
- Administrator accounts.
- Student profiles with course references.
- Academic course records.

### Request & Authentication Workflow

1. The administrator submits login credentials or initial setup registration through the React interface.
2. Express validates credentials or the private setup key.
3. Passwords are securely hashed and verified using bcryptjs.
4. The server generates a JWT stored in an HTTP-only cookie.
5. React accesses protected workspace pages.
6. Axios communicates with protected REST API endpoints.
7. Express and Mongoose validate requests, enforce business rules, and query MongoDB.
8. JSON responses update the frontend interface.

### Main API Endpoints

| Endpoint | Purpose |
|---|---|
| `/api/auth/me` | Get authenticated administrator details |
| `/api/dashboard/stats` | Retrieve dashboard statistics |
| `/api/students` | Manage student records |
| `/api/courses` | Manage academic courses |

---

## 4. Project Setup and Installation

### Prerequisites

Make sure the following tools are installed:

- Node.js 20.19 or newer.
- npm.
- MongoDB Community Server or MongoDB Atlas.
- Visual Studio Code.
- Git.

### Step 1: Clone the Repository

Open your terminal and execute:

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

Navigate to the project directory:

```bash
cd Campusly
```

Install dependencies:

```bash
npm install
```

### Step 2: Configure Backend Environment

Create a `.env` file inside the `backend` directory.

Use `backend/.env.example` as a template.

Add the following configuration:

```env
NODE_ENV=development
PORT=5000

MONGODB_URI=mongodb://127.0.0.1:27017/student_management

JWT_SECRET=YOUR_SECURE_RANDOM_SECRET
JWT_EXPIRES_IN=1d

ADMIN_SETUP_KEY=YOUR_PRIVATE_SETUP_KEY

CLIENT_ORIGIN=http://localhost:5173
```

**Important:** Never commit real environment variables, database credentials, JWT secrets, or setup keys to GitHub.

### Step 3: Configure Frontend Environment

If you need to override the default API URL, create a `.env` file inside the `frontend` directory.

For direct Express backend communication:

```env
VITE_API_URL=http://localhost:5000/api
```

If your project uses the Vite development proxy, follow the existing frontend configuration instead.

### Step 4: Start MongoDB

Make sure your MongoDB server is running.

You can use either:
- Local MongoDB Community Server.
- MongoDB Atlas cloud database.

For MongoDB Atlas, configure the correct connection string in `backend/.env` and allow your deployment server's IP address in the Atlas network access settings.

---

## 5. Instructions to Run the Application

### Start the Backend Server

From the project root directory, open a terminal and execute:

```bash
npm run dev:backend
```

The backend server will run on the configured port (default: `5000`).

### Start the Frontend Server

Open a second terminal from the project root directory and execute:

```bash
npm run dev:frontend
```

The frontend development server will run at:

```text
http://localhost:5173
```

Open the application in your browser:

**http://localhost:5173**

### Create the First Administrator Account

1. Open the application.
2. Navigate to the administrator sign-in screen.
3. Open the administrator registration option.
4. Enter the `ADMIN_SETUP_KEY` configured in `backend/.env`.
5. Create the initial administrator account.
6. Sign in using the registered credentials.

The initial administrator registration is a one-time initialization process for each database.

---

## 6. Testing and Production Build

### Run Automated Backend Tests

Execute the following command from the project root:

```bash
npm run test:backend
```

The automated backend integration tests cover:

- Authentication.
- Course CRUD operations.
- Student CRUD operations.
- Dashboard statistics.
- Input validation.
- API error handling.

**Test Result:** All 8 automated backend integration tests passed.

### Create Production Frontend Build

Execute:

```bash
npm run build:frontend
```

This generates an optimized production build of the frontend application.

---

## 7. Application Screenshots

### 1. Admin Sign-In Screen
![Admin Sign-In](screenshots/admin_signIn_page.png)

### 2. Workspace Dashboard
![Dashboard](screenshots/Dashboard.png)

### 3. Add / Edit Course Form
![Edit Course](screenshots/Edit_Course.png)

### 4. Courses Catalog View
![Course Catalog](screenshots/Course_Catalog_view.png)

### 5. Add Student Form
![Add Student](screenshots/Add_student_form.png)

### 6. Student Profile & Enrollment
![Student Profile](screenshots/student_profile_and_enrollment.png)

### 7. Automated Backend Test Results
![Backend Tests](screenshots/Automated_backend_test_result.png)
---

## 8. AI Development Experience – Code0 by Frigga Cloud Lab

I used **Code0 by Frigga Cloud Lab** during the development of Campusly to improve my development workflow and understand the project architecture.

Code0 helped me:
- Inspect the project structure and understand the relationship between frontend and backend modules.
- Understand how React pages, Express routes, middleware, and Mongoose schemas work together.
- Plan application features and implement targeted improvements.
- Debug issues across backend controllers, validators, and frontend views.
- Understand the one-time administrator setup key (`ADMIN_SETUP_KEY`) implementation.
- Review authentication workflows and protected routes.

Every AI-assisted suggestion and code change was manually reviewed and verified by running the application and executing the automated backend tests.

### My Approach to Using Code0

I treated Code0 as a collaborative engineering assistant rather than a blind code generator.

I provided clear and specific prompts, reviewed code changes before accepting them, and verified the application through UI testing and automated test execution.

---

## 9. Specific Tasks Where I Used Code0

### 1. Admin Setup Key Design & Onboarding Fix
Used AI guidance to structure the one-time `ADMIN_SETUP_KEY` registration workflow and implemented fixes using Code0 to ensure secure initial administrator onboarding without leaving public registration open.

### 2. Cross-File Debugging & Code Fixes
Used Code0 to trace issues across backend controllers, validators, and frontend views and apply targeted fixes.

### 3. Authentication & Protected Route Verification
Reviewed how authentication endpoints, JWT/HTTP-only cookie sessions, and protected workspace routes interact between frontend and backend.

### 4. Student & Course CRUD Validation Rules
Reviewed input validation, duplicate prevention for student IDs and email addresses, and course deletion protection when students are enrolled.

### 5. Automated Test & Build Verification
Used Code0 context while verifying the 8 backend integration test scenarios covering authentication, course CRUD, student CRUD, dashboard statistics, and input validation.

---

## 10. Project Highlights

- Full-stack MERN application.
- Secure administrator authentication.
- Complete Student and Course CRUD functionality.
- Real-time dashboard statistics and enrollment charts.
- Search, filtering, and pagination.
- MongoDB data validation and relationship management.
- Responsive React interface.
- Automated backend integration testing.
- AI-assisted development using Code0 by Frigga Cloud Lab.

---

## 11. Future Enhancements

Potential improvements for future versions include:

- Student login and individual student dashboards.
- Role-based access control for multiple administrators.
- Student attendance management.
- Examination and result management.
- Fee payment tracking.
- PDF report generation and data export.
- Email notifications.
- Advanced analytics and reporting.

---

## 12. Author

**Adarsh Ankit**

MCA Post Graduate | Full Stack Developer

**Technologies:** JavaScript, React.js, Node.js, Express.js, MongoDB, SQL

**GitHub:** [Adarsh-hub-max](https://github.com/Adarsh-hub-max)

---

## Conclusion

Campusly demonstrates the development of a complete full-stack Student Management System using modern web technologies. It combines secure authentication, student and course management, dashboard analytics, database validation, and automated testing into a single application.

The project also provided practical experience in REST API development, frontend-backend integration, database management, debugging, software testing, and AI-assisted software development.