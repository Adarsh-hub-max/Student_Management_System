import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { BookOpen, GraduationCap, LayoutDashboard, LogOut, Menu, Users, X } from 'lucide-react';
import { useState } from 'react';
import { useAuth } from '../context/AuthContext.jsx';

const navigation = [
  { to: '/', label: 'Overview', icon: LayoutDashboard, end: true },
  { to: '/students', label: 'Students', icon: Users },
  { to: '/courses', label: 'Courses', icon: BookOpen }
];

export default function Shell() {
  const { user, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const [signingOut, setSigningOut] = useState(false);
  const navigate = useNavigate();

  async function handleLogout() {
    setSigningOut(true);
    try { await logout(); navigate('/login'); } finally { setSigningOut(false); }
  }

  return <div className="app-shell">
    <aside className={`sidebar ${open ? 'sidebar-open' : ''}`}>
      <div className="brand"><div className="brand-mark"><GraduationCap size={21} /></div><span>campusly</span></div>
      <div className="nav-caption">WORKSPACE</div>
      <nav className="side-nav">{navigation.map(({ to, label, icon: Icon, end }) =>
        <NavLink key={to} to={to} end={end} onClick={() => setOpen(false)} className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
          <Icon size={18} strokeWidth={1.8} /><span>{label}</span>
        </NavLink>)}</nav>
      <div className="sidebar-bottom">
        <div className="help-card"><div className="help-icon"><GraduationCap size={18} /></div><strong>Need a hand?</strong><span>Manage your campus with ease.</span></div>
        <div className="profile-row"><div className="avatar">{user?.name?.slice(0, 1).toUpperCase()}</div><div className="profile-info"><strong>{user?.name}</strong><span>Administrator</span></div>
          <button className="icon-button logout-button" onClick={handleLogout} disabled={signingOut} title="Sign out"><LogOut size={17} /></button></div>
      </div>
    </aside>
    {open && <button className="mobile-backdrop" aria-label="Close menu" onClick={() => setOpen(false)} />}
    <main className="main-panel">
      <header className="topbar"><button className="icon-button menu-button" onClick={() => setOpen(!open)} aria-label={open ? 'Close menu' : 'Open menu'}>{open ? <X size={20} /> : <Menu size={20} />}</button>
        <div className="breadcrumb">Workspace <span>/</span> <strong>Administration</strong></div><div className="topbar-right"><span className="status-dot" /> Academic management</div></header>
      <div className="page-content"><Outlet /></div>
    </main>
  </div>;
}
