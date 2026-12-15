import { useEffect, useState } from 'react';
import { ArrowLeft, Save } from 'lucide-react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import api, { getErrorMessage } from '../services/api.js';
import PageHeader from '../components/PageHeader.jsx';
import { Loading } from '../components/Feedback.jsx';

const empty = { courseName: '', courseCode: '', duration: '', fees: '', description: '' };
export default function CourseFormPage({ edit = false }) {
  const { id } = useParams(); const navigate = useNavigate(); const [form, setForm] = useState(empty); const [error, setError] = useState(''); const [loading, setLoading] = useState(edit); const [busy, setBusy] = useState(false);
  useEffect(() => { if (!edit) return; api.get('/courses').then(({ data }) => { const course = data.data.courses.find((item) => item._id === id); if (!course) throw new Error('Course not found.'); setForm({ courseName: course.courseName, courseCode: course.courseCode, duration: course.duration, fees: String(course.fees), description: course.description || '' }); }).catch((e) => setError(getErrorMessage(e))).finally(() => setLoading(false)); }, [edit, id]);
  function update(e) { setForm({ ...form, [e.target.name]: e.target.value }); }
  async function submit(e) { e.preventDefault(); setBusy(true); setError(''); try { if (edit) await api.put(`/courses/${id}`, form); else await api.post('/courses', form); navigate('/courses'); } catch (err) { setError(getErrorMessage(err)); } finally { setBusy(false); } }
  if (loading) return <Loading />;
  return <><PageHeader eyebrow={edit ? 'COURSE CATALOG' : 'NEW PROGRAM'} title={edit ? 'Edit course' : 'Add a course'} description={edit ? 'Update the details for this academic program.' : 'Create a program for your students to enroll in.'} action={<Link className="button button-outline" to="/courses"><ArrowLeft size={16} /> Back to courses</Link>} />
    {error && <div className="notice notice-error">{error}</div>}<form className="panel form-panel compact-form" onSubmit={submit}><div className="form-section"><div className="form-section-heading"><span className="form-step">01</span><div><h2>Course details</h2><p>Give your program a name and a clear course code.</p></div></div><div className="form-grid">
      <label>Course name<input name="courseName" value={form.courseName} onChange={update} placeholder="e.g. Human-centered Design" maxLength="120" required /></label>
      <label>Course code<input name="courseCode" value={form.courseCode} onChange={update} placeholder="e.g. HCD-101" maxLength="20" required /></label>
      <label>Duration<input name="duration" value={form.duration} onChange={update} placeholder="e.g. 12 weeks" maxLength="80" required /></label>
      <label>Fees<input name="fees" type="number" min="0" step="0.01" value={form.fees} onChange={update} placeholder="e.g. 1200" required /></label>
      <label className="field-wide">Description<textarea name="description" rows="4" maxLength="2000" value={form.description} onChange={update} placeholder="What will students learn in this course?" /></label>
    </div></div><div className="form-actions"><Link className="button button-outline" to="/courses">Cancel</Link><button className="button button-primary" disabled={busy}><Save size={16} />{busy ? 'Saving…' : edit ? 'Save changes' : 'Add course'}</button></div></form></>;
}
