import { Navigate, Route, Routes } from 'react-router-dom';
import Shell from './components/Shell.jsx';
import ProtectedRoute from './routes/ProtectedRoute.jsx';
import AuthPage from './pages/AuthPage.jsx';
import DashboardPage from './pages/DashboardPage.jsx';
import StudentsPage from './pages/StudentsPage.jsx';
import StudentFormPage from './pages/StudentFormPage.jsx';
import StudentDetailsPage from './pages/StudentDetailsPage.jsx';
import CoursesPage from './pages/CoursesPage.jsx';
import CourseFormPage from './pages/CourseFormPage.jsx';
import NotFoundPage from './pages/NotFoundPage.jsx';

export default function App() {
  return <Routes><Route path="/login" element={<AuthPage />} /><Route path="/register" element={<Navigate to="/login" replace />} /><Route element={<ProtectedRoute />}><Route element={<Shell />}><Route index element={<DashboardPage />} /><Route path="students" element={<StudentsPage />} /><Route path="students/new" element={<StudentFormPage />} /><Route path="students/:id" element={<StudentDetailsPage />} /><Route path="students/:id/edit" element={<StudentFormPage edit />} /><Route path="courses" element={<CoursesPage />} /><Route path="courses/new" element={<CourseFormPage />} /><Route path="courses/:id/edit" element={<CourseFormPage edit />} /></Route></Route><Route path="/404" element={<NotFoundPage />} /><Route path="*" element={<Navigate to="/404" replace />} /></Routes>;
}
