# Campusly – Student Management System

## 1. Project Overview

**Campusly** is a full-stack Student Management System developed using the MERN Stack (MongoDB, Express.js, React.js, and Node.js).

The application provides a centralized platform for administrators to manage student information, maintain course records, monitor student enrollment, and view important academic statistics through an interactive dashboard.

It simplifies student administration by providing secure authentication, efficient record management, search functionality, and real-time enrollment statistics.

## 2. Problem Statement

Managing student information and course records manually can be time-consuming and difficult to maintain. Educational institutions often use spreadsheets or disconnected systems to manage student details and course information.

Campusly addresses this problem by providing a centralized web-based application where administrators can securely manage student records, maintain courses, and monitor enrollment information efficiently.

## 3. Project Objectives

- Develop a centralized student management platform.
- Implement secure administrator authentication.
- Perform CRUD operations on student records.
- Manage course information efficiently.
- Provide search, filtering, and pagination.
- Display enrollment statistics through an interactive dashboard.
- Maintain data consistency and security through backend validation.

## 4. Features and Functionality

### A. Admin Authentication
- Secure administrator registration and login.
- One-time administrator registration using a private setup key.
- Password encryption using bcrypt.
- JWT-based authentication.
- HTTP-only cookie-based session management.
- Protected application pages and backend APIs.
- Secure logout functionality.

### B. Dashboard
- Display total registered students.
- Display total available courses.
- Show recently added students.
- Display course-wise enrollment statistics.
- Interactive enrollment charts.

### C. Student Management
- Add new student records.
- View all registered students.
- Update existing student information.
- Delete student records with confirmation.
- Search students by relevant details.
- Filter students based on courses.
- Pagination for student records.
- Prevent duplicate student IDs and email addresses.
- Display associated course information.

### D. Course Management
- Add new courses.
- View available courses.
- Update course details.
- Delete courses.
- Manage course information and fees.
- Prevent deletion of courses that are currently assigned to students.

### E. Validation and Error Handling
- Validate user input.
- Check duplicate records.
- Validate MongoDB ObjectIds.
- Handle invalid requests and missing records.
- Implement centralized error handling.
- Provide meaningful JSON error responses.
- Implement login rate limiting and security headers.

### F. Responsive User Interface
- Modern administrator dashboard.
- Responsive layouts for desktop and mobile.
- Interactive tables and forms.
- Search and filtering controls.
- Dashboard statistics and charts.

## 5. Technologies Used

The project uses the following technologies:

### Frontend Technologies

| Technology | Purpose |
|---|---|
| HTML5 | Structure of web pages |
| CSS3 | Styling and responsive layouts |
| JavaScript | Frontend functionality and logic |
| React.js 18 | Building reusable UI components |
| Vite | Frontend development and build tool |
| React Router DOM | Client-side navigation and routing |
| Axios | Communication with backend APIs |
| Recharts | Dashboard charts and statistics |
| Lucide React | Icons and visual elements |
| Custom CSS | Application styling and responsive design |

### Backend Technologies

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime environment |
| Express.js | Backend framework and REST API development |
| Mongoose | MongoDB object data modeling |
| JWT | User authentication |
| bcryptjs | Password hashing |
| Helmet | HTTP security headers |
| CORS | Cross-origin request management |

### Database

| Technology | Purpose |
|---|---|
| MongoDB | NoSQL database for storing application data |
| MongoDB Memory Server | Isolated database environment for automated tests |

### Testing and Development Tools

| Tool | Purpose |
|---|---|
| VS Code | Application development |
| Git | Version control |
| GitHub | Source code hosting |
| Postman | REST API testing |
| Node.js Test Runner | Automated backend testing |
| Supertest | API integration testing |
| GitHub Copilot | AI-assisted development |
| Code0 | AI-assisted repository analysis, development planning and debugging |

## 6. Application Architecture

The application follows a modular client-server architecture.

**Frontend:** React.js handles the user interface, navigation, forms, authentication state, and communication with backend APIs.

**Backend:** Node.js and Express.js handle incoming HTTP requests, business logic, authentication, validation, and API responses.

**Database:** MongoDB stores administrator accounts, student records, and course information. Mongoose manages database schemas, relationships, and queries.

### Application Workflow

1. The administrator logs into the application.
2. React sends authentication requests to the Express backend.
3. The backend verifies credentials and generates a JWT.
4. The JWT is stored in an HTTP-only cookie.
5. The administrator accesses protected dashboard features.
6. React communicates with backend REST APIs through Axios.
7. Express processes requests and interacts with MongoDB using Mongoose.
8. The backend returns JSON responses to the frontend.
9. React updates the interface with the latest information.

## 7. Project Folder Structure

```text
Campusly/
│
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── utils/
│   │   └── validators/
│   │
│   ├── tests/
│   ├── .env.example
│   ├── package.json
│   └── server.js
│
├── frontend/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── routes/
│   │   ├── services/
│   │   └── styles/
│   │
│   ├── .env.example
│   └── package.json
│
├── docs/
│   ├── API_DOCUMENTATION.md
│   ├── TESTING.md
│   └── CODE0_USAGE.md
│
├── screenshots/
├── .gitignore
├── package.json
└── README.md
```

## 8. Database Design

The application uses three main MongoDB collections:

**Users**
- Name
- Email
- Password
- Role

**Students**
- Student ID
- Name
- Email
- Phone
- Gender
- Date of Birth
- Address
- Course Reference
- Admission Date

**Courses**
- Course Name
- Course Code
- Description
- Duration
- Fees

Mongoose schemas provide data validation, unique constraints, and relationships between students and courses.

## 9. REST API Endpoints

| HTTP Method | Endpoint | Description |
|---|---|---|
| POST | /api/auth/register | Register administrator |
| POST | /api/auth/login | Administrator login |
| POST | /api/auth/logout | Logout administrator |
| GET | /api/auth/me | Get current administrator |
| GET | /api/students | Retrieve student records |
| POST | /api/students | Add a new student |
| GET | /api/students/:id | Retrieve student details |
| PUT | /api/students/:id | Update student details |
| DELETE | /api/students/:id | Delete student |
| GET | /api/courses | Retrieve courses |
| POST | /api/courses | Add a course |
| PUT | /api/courses/:id | Update course |
| DELETE | /api/courses/:id | Delete course |
| GET | /api/dashboard/stats | Retrieve dashboard statistics |
| GET | /api/health | Check backend availability |

## 10. Installation and Setup

### Prerequisites

- Node.js 20.19 or newer.
- npm.
- MongoDB Community Server or MongoDB Atlas.
- Visual Studio Code.

### Step 1: Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd Campusly
```

### Step 2: Install Dependencies

```bash
npm install
```

### Step 3: Configure Backend Environment

Create a `.env` file inside the backend directory using `.env.example` as a reference.

Configure:

```env
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/student_management
JWT_SECRET=YOUR_SECURE_RANDOM_SECRET
JWT_EXPIRES_IN=1d
ADMIN_SETUP_KEY=YOUR_PRIVATE_SETUP_KEY
CLIENT_ORIGIN=http://localhost:5173
```

Never publish actual credentials or secret keys.

### Step 4: Configure Frontend Environment

Create a `.env` file inside the frontend directory if a custom API URL is required.

```env
VITE_API_URL=http://localhost:5000/api
```

### Step 5: Start MongoDB

Ensure that your local MongoDB server is running or configure a valid MongoDB Atlas connection.

### Step 6: Run the Backend

Open a terminal in the project root:

```bash
npm run dev:backend
```

### Step 7: Run the Frontend

Open another terminal:

```bash
npm run dev:frontend
```

### Step 8: Open the Application

```text
http://localhost:5173
```

Use the administrator registration page and the private setup key to initialize the first administrator account.

## 11. Testing

The backend application includes automated API integration tests using:

- Node.js built-in test runner.
- Supertest.
- MongoDB Memory Server.

Run backend tests:

```bash
npm run test:backend
```

Build the frontend:

```bash
npm run build:frontend
```

Major testing scenarios include authentication, protected routes, student CRUD, course CRUD, duplicate prevention, search, pagination, course deletion restrictions, dashboard statistics, and input validation.

Postman can also be used to test REST API endpoints manually.

## 12. Known Limitations

- All administrators currently have the same access permissions.
- No role-based access control is implemented.
- Browser end-to-end testing and deployment smoke testing are not covered by the automated test suite.
- Course fees currently use USD formatting in the sample interface.
- Production deployment has not yet been performed or independently verified.

## 13. AI Development Tools

AI-assisted development tools were used to support application development, code understanding, planning, debugging, and implementation.

**GitHub Copilot:** Used for AI-assisted code generation, implementation suggestions, and development support.

**Code0:** Used for repository understanding, development planning, and selected coding or debugging activities.

Specific Code0 activities and independently verified outcomes are documented in `docs/CODE0_USAGE.md`.

Only verified activities should be reported in the final assessment submission.

## 14. Future Enhancements

- Student attendance management.
- Student profile photo upload.
- Role-based access control.
- Student performance and examination management.
- Export student records to Excel and PDF.
- Email notifications.
- Advanced reporting and analytics.

## 15. Conclusion

Campusly provides a centralized and efficient solution for managing student records and course information. By combining React.js, Node.js, Express.js, and MongoDB, the application demonstrates full-stack development concepts, REST API integration, database management, authentication, validation, and responsive user interface development.
