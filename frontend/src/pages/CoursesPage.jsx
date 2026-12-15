import { useEffect, useState } from 'react';
import { ArrowUpRight, BookOpen, Clock3, Pencil, Plus, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import api, { getErrorMessage } from '../services/api.js';
import PageHeader from '../components/PageHeader.jsx';
import { EmptyState, ErrorMessage, Loading } from '../components/Feedback.jsx';

const palette = ['#f1edff', '#e7f7f1', '#fff2e4', '#ffecef', '#eaf5ff'];
export default function CoursesPage() {
  const [courses, setCourses] = useState([]); const [loading, setLoading] = useState(true); const [error, setError] = useState('');
  async function load() { setLoading(true); setError(''); try { const result = await api.get('/courses'); setCourses(result.data.data.courses); } catch (e) { setError(getErrorMessage(e)); } finally { setLoading(false); } }
  useEffect(() => { load(); }, []);
  async function remove(course) { if (!window.confirm(`Delete ${course.courseName}? Courses with enrolled students cannot be deleted.`)) return; try { await api.delete(`/courses/${course._id}`); await load(); } catch (e) { setError(getErrorMessage(e)); } }
  return <><PageHeader eyebrow="ACADEMIC CATALOG" title="Courses" description="Build and maintain the programs available to your students." action={<Link to="/courses/new" className="button button-primary"><Plus size={17} /> Add course</Link>} />
    {error && <div className="notice notice-error">{error}<button onClick={load} className="notice-action">Retry</button></div>}
    {loading ? <Loading label="Loading course catalog…" /> : courses.length ? <div className="course-grid">{courses.map((course, index) => <article className="panel course-card" key={course._id}><div className="course-card-top"><div className="course-emblem" style={{ background: palette[index % palette.length] }}>{course.courseName.slice(0, 1).toUpperCase()}</div><div className="course-code">{course.courseCode}</div><div className="row-actions"><Link className="icon-button" to={`/courses/${course._id}/edit`} aria-label={`Edit ${course.courseName}`}><Pencil size={15} /></Link><button className="icon-button danger-hover" onClick={() => remove(course)} aria-label={`Delete ${course.courseName}`}><Trash2 size={15} /></button></div></div><h2>{course.courseName}</h2><p className="course-description">{course.description || 'A learning program designed to help students build practical knowledge and skills.'}</p><div className="course-card-footer"><span><Clock3 size={15} />{course.duration}</span><strong>{new Intl.NumberFormat(undefined, { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(course.fees)}</strong></div><Link className="course-card-link" to="/students"><BookOpen size={15} /> Browse students <ArrowUpRight size={15} /></Link></article>)}</div> : <div className="panel"><EmptyState title="Your catalog starts here" action={<Link to="/courses/new" className="button button-primary"><Plus size={16} /> Add a course</Link>}>Create a course before enrolling students.</EmptyState></div>}</>;
}
