import { useEffect, useState } from 'react';
import { ArrowLeft, CalendarDays, Mail, MapPin, Pencil, Phone, Trash2 } from 'lucide-react';
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import api, { getErrorMessage } from '../services/api.js';
import PageHeader from '../components/PageHeader.jsx';
import { ErrorMessage, Loading } from '../components/Feedback.jsx';

export default function StudentDetailsPage() {
  const { id } = useParams(); const location = useLocation(); const navigate = useNavigate();
  const [student, setStudent] = useState(null); const [loading, setLoading] = useState(true); const [error, setError] = useState('');
  useEffect(() => { api.get(`/students/${id}`).then((res) => setStudent(res.data.data.student)).catch((e) => setError(getErrorMessage(e))).finally(() => setLoading(false)); }, [id]);
  async function remove() { if (!window.confirm(`Delete ${student.name}? This action cannot be undone.`)) return; try { await api.delete(`/students/${id}`); navigate('/students'); } catch (e) { setError(getErrorMessage(e)); } }
  if (loading) return <Loading />;
  if (error && !student) return <ErrorMessage>{error}</ErrorMessage>;
  return <><PageHeader eyebrow="STUDENT PROFILE" title={student.name} description={`Student record · ${student.studentId}`} action={<><Link to="/students" className="button button-outline"><ArrowLeft size={16} /> All students</Link><Link to={`/students/${id}/edit`} className="button button-primary"><Pencil size={16} /> Edit student</Link></>} />
    {error && <div className="notice notice-error">{error}</div>}{location.state?.notice && <div className="notice notice-success">{location.state.notice}</div>}
    <div className="details-layout"><section className="panel profile-card"><div className="profile-hero"><div className="profile-large-avatar">{student.name.split(' ').map((x) => x[0]).slice(0, 2).join('').toUpperCase()}</div><div><span className="status-pill">Enrolled</span><h2>{student.name}</h2><span className="profile-id">{student.studentId}</span></div></div><div className="details-section"><div className="eyebrow">CONTACT INFORMATION</div><Detail icon={<Mail size={17} />} label="Email address" value={student.email} /><Detail icon={<Phone size={17} />} label="Phone number" value={student.phone} /><Detail icon={<MapPin size={17} />} label="Address" value={student.address} /></div><button className="delete-link" onClick={remove}><Trash2 size={15} /> Delete student record</button></section>
      <div className="details-main"><section className="panel details-card"><div className="panel-heading"><div><div className="eyebrow">ENROLLMENT</div><h2>Course information</h2></div><span className="course-chip">{student.course?.courseCode}</span></div><div className="course-highlight"><div className="course-emblem">{student.course?.courseName?.slice(0, 1)}</div><div><h3>{student.course?.courseName || 'Course unavailable'}</h3><p>{student.course?.duration}</p></div></div><div className="detail-grid"><Detail label="Admission date" value={new Date(student.admissionDate).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })} /><Detail label="Date of birth" value={new Date(student.dateOfBirth).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })} /><Detail label="Gender" value={student.gender} /><Detail label="Course fee" value={student.course?.fees != null ? new Intl.NumberFormat(undefined, { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(student.course.fees) : '—'} /></div></section><div className="detail-tip"><CalendarDays size={18} /><span>Record created <strong>{new Date(student.createdAt).toLocaleDateString()}</strong></span></div></div></div></>;
}
function Detail({ icon, label, value }) { return <div className="detail-item">{icon && <span className="detail-icon">{icon}</span>}<div><span>{label}</span><strong>{value || '—'}</strong></div></div>; }
