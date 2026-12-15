import { useEffect, useState } from 'react';
import { ArrowUpRight, BookOpen, Plus, Users } from 'lucide-react';
import { Bar, BarChart, CartesianGrid, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { Link } from 'react-router-dom';
import api, { getErrorMessage } from '../services/api.js';
import PageHeader from '../components/PageHeader.jsx';
import { ErrorMessage, Loading } from '../components/Feedback.jsx';

const COLORS = ['#7c68ee', '#46b99a', '#f0a75c', '#ed7d9d', '#59a6d9', '#b48add'];
const initials = (name = '') => name.split(' ').map((part) => part[0]).slice(0, 2).join('').toUpperCase();

export default function DashboardPage() {
  const [data, setData] = useState(null); const [error, setError] = useState(''); const [loading, setLoading] = useState(true);
  async function load() { setLoading(true); setError(''); try { const response = await api.get('/dashboard/stats'); setData(response.data.data); } catch (e) { setError(getErrorMessage(e)); } finally { setLoading(false); } }
  useEffect(() => { load(); }, []);
  if (loading) return <Loading label="Preparing your overview…" />;
  if (error) return <ErrorMessage onRetry={load}>{error}</ErrorMessage>;
  const chartData = data.courseStats.map((item) => ({ name: item.courseCode || item.courseName, students: item.students }));

  return <><PageHeader eyebrow="CAMPUS OVERVIEW" title="Good to see you." description="Here’s what’s happening across your campus today." action={<Link className="button button-primary" to="/students/new"><Plus size={17} /> Add student</Link>} />
    <section className="stats-grid">
      <StatCard label="Total students" value={data.totalStudents} note="Across all active courses" icon={<Users size={19} />} tone="purple" />
      <StatCard label="Available courses" value={data.totalCourses} note="Courses in your catalog" icon={<BookOpen size={19} />} tone="mint" />
      <div className="stat-card stat-card-highlight"><div className="stat-card-top"><span>QUICK ACTION</span><div className="stat-icon stat-icon-orange"><Plus size={19} /></div></div><strong className="quick-value">Keep growing</strong><div className="stat-note">Add a student or build your course catalog.</div><Link to="/courses/new" className="quick-link">Add a course <ArrowUpRight size={15} /></Link></div>
    </section>
    <section className="dashboard-grid"><div className="panel chart-panel"><div className="panel-heading"><div><div className="eyebrow">ENROLLMENT</div><h2>Students by course</h2></div><Link to="/courses" className="text-link">View courses <ArrowUpRight size={15} /></Link></div>
      {chartData.length ? <div className="chart-wrap"><ResponsiveContainer width="100%" height="100%"><BarChart data={chartData} margin={{ top: 12, right: 12, left: -20, bottom: 4 }}><CartesianGrid stroke="#edf0f6" vertical={false} /><XAxis dataKey="name" tickLine={false} axisLine={false} tick={{ fill: '#9299a9', fontSize: 12 }} /><YAxis allowDecimals={false} tickLine={false} axisLine={false} tick={{ fill: '#9299a9', fontSize: 12 }} /><Tooltip cursor={{ fill: '#f7f6ff' }} contentStyle={{ border: '1px solid #eceaf6', borderRadius: 12, boxShadow: '0 8px 24px #2221' }} /><Bar dataKey="students" radius={[7, 7, 2, 2]} barSize={34}>{chartData.map((item, index) => <Cell key={item.name} fill={COLORS[index % COLORS.length]} />)}</Bar></BarChart></ResponsiveContainer></div> : <div className="chart-empty">Add courses and students to see enrollment insights.</div>}
      <div className="chart-legend">{data.courseStats.slice(0, 4).map((course, index) => <span key={course.courseCode}><i style={{ background: COLORS[index % COLORS.length] }} />{course.courseName}</span>)}</div></div>
      <div className="panel recent-panel"><div className="panel-heading"><div><div className="eyebrow">THE LATEST</div><h2>Recently added</h2></div><Link to="/students" className="icon-button subtle-button" aria-label="View all students"><ArrowUpRight size={18} /></Link></div>
        {data.recentStudents.length ? <div className="recent-list">{data.recentStudents.map((student, index) => <Link className="recent-item" to={`/students/${student._id}`} key={student._id}><div className={`student-avatar avatar-tone-${index % 4}`}>{initials(student.name)}</div><div className="recent-person"><strong>{student.name}</strong><span>{student.course?.courseName || 'No course'}</span></div><span className="recent-id">{student.studentId}</span></Link>)}</div> : <div className="recent-empty"><span className="empty-mark">✦</span><strong>Your first student is waiting</strong><Link to="/students/new">Add a student</Link></div>}</div></section>
  </>;
}

function StatCard({ label, value, note, icon, tone }) { return <div className="stat-card"><div className="stat-card-top"><span>{label}</span><div className={`stat-icon stat-icon-${tone}`}>{icon}</div></div><strong className="stat-value">{value.toLocaleString()}</strong><div className="stat-note">{note}</div><div className={`stat-spark spark-${tone}`}><span /><span /><span /><span /><span /><span /><span /><span /></div></div>; }
