import { useEffect, useState } from 'react';
import { ArrowLeft, Save } from 'lucide-react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import api, { getErrorMessage } from '../services/api.js';
import PageHeader from '../components/PageHeader.jsx';
import { ErrorMessage, Loading } from '../components/Feedback.jsx';

const blank = { studentId: '', name: '', email: '', phone: '', gender: '', dateOfBirth: '', address: '', course: '', admissionDate: new Date().toISOString().slice(0, 10) };
const asDate = (value) => value ? new Date(value).toISOString().slice(0, 10) : '';

export default function StudentFormPage({ edit = false }) {
  const { id } = useParams(); const navigate = useNavigate(); const [form, setForm] = useState(blank); const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(edit); const [busy, setBusy] = useState(false); const [error, setError] = useState('');
  useEffect(() => { Promise.all([api.get('/courses'), edit ? api.get(`/students/${id}`) : Promise.resolve(null)]).then(([courseResult, studentResult]) => {
    setCourses(courseResult.data.data.courses);
    if (studentResult) { const student = studentResult.data.data.student; setForm({ studentId: student.studentId, name: student.name, email: student.email, phone: student.phone, gender: student.gender, dateOfBirth: asDate(student.dateOfBirth), address: student.address, course: student.course?._id || '', admissionDate: asDate(student.admissionDate) }); }
  }).catch((e) => setError(getErrorMessage(e))).finally(() => setLoading(false)); }, [edit, id]);
  function update(event) { setForm({ ...form, [event.target.name]: event.target.value }); }
  async function submit(event) { event.preventDefault(); setBusy(true); setError(''); try { const result = edit ? await api.put(`/students/${id}`, form) : await api.post('/students', form); navigate(`/students/${result.data.data.student._id}`, { state: { notice: edit ? 'Student details updated.' : 'Student added successfully.' } }); } catch (e) { setError(getErrorMessage(e)); } finally { setBusy(false); } }
  if (loading) return <Loading />;
  return <><PageHeader eyebrow={edit ? 'STUDENT RECORD' : 'NEW RECORD'} title={edit ? 'Edit student' : 'Add a student'} description={edit ? 'Update this student’s personal and enrollment details.' : 'Add a student to your campus records.'} action={<Link to="/students" className="button button-outline"><ArrowLeft size={16} /> Back to students</Link>} />
    {error && <div className="form-error"><ErrorMessage>{error}</ErrorMessage></div>}
    <form className="panel form-panel" onSubmit={submit}><div className="form-section"><div className="form-section-heading"><span className="form-step">01</span><div><h2>Personal information</h2><p>Basic details to identify and contact the student.</p></div></div><div className="form-grid">
      <Field label="Student ID" name="studentId" value={form.studentId} update={update} placeholder="e.g. STU-2025-001" required />
      <Field label="Full name" name="name" value={form.name} update={update} placeholder="Student’s full name" required />
      <Field label="Email address" name="email" type="email" value={form.email} update={update} placeholder="student@school.edu" required />
      <Field label="Phone number" name="phone" type="tel" value={form.phone} update={update} placeholder="+1 (555) 000-0000" required />
      <label>Gender<select name="gender" value={form.gender} onChange={update} required><option value="">Select gender</option>{['Female', 'Male', 'Non-binary', 'Prefer not to say'].map((value) => <option key={value}>{value}</option>)}</select></label>
      <Field label="Date of birth" name="dateOfBirth" type="date" value={form.dateOfBirth} update={update} required />
      <label className="field-wide">Address<textarea name="address" value={form.address} onChange={update} rows="3" maxLength="500" placeholder="Street address, city, region" required /></label>
    </div></div><div className="form-section"><div className="form-section-heading"><span className="form-step">02</span><div><h2>Course & admission</h2><p>Choose the student’s program and start date.</p></div></div><div className="form-grid">
      <label>Course<select name="course" value={form.course} onChange={update} required><option value="">Select a course</option>{courses.map((course) => <option key={course._id} value={course._id}>{course.courseName} ({course.courseCode})</option>)}</select>{courses.length === 0 && <span className="field-hint">Add a course before registering a student.</span>}</label>
      <Field label="Admission date" name="admissionDate" type="date" value={form.admissionDate} update={update} required />
    </div></div><div className="form-actions"><Link className="button button-outline" to="/students">Cancel</Link><button className="button button-primary" disabled={busy || courses.length === 0}><Save size={16} /> {busy ? 'Saving…' : edit ? 'Save changes' : 'Add student'}</button></div></form></>;
}

function Field({ label, name, value, update, type = 'text', placeholder, required }) { return <label>{label}<input name={name} type={type} value={value} onChange={update} placeholder={placeholder} required={required} maxLength={name === 'studentId' ? 30 : undefined} /></label>; }
