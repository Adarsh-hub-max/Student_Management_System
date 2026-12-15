import { useEffect, useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { ArrowRight, GraduationCap, LockKeyhole } from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';
import api, { getErrorMessage } from '../services/api.js';

export default function AuthPage() {
  const { user, login, register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '', setupKey: '' });
  const [registering, setRegistering] = useState(false);
  const [registrationAvailable, setRegistrationAvailable] = useState(false);
  const [setupCheckError, setSetupCheckError] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    api.get('/auth/setup-status')
      .then(({ data }) => setRegistrationAvailable(data.data.registrationAvailable))
      .catch((requestError) => setSetupCheckError(getErrorMessage(requestError)));
  }, []);

  if (user) return <Navigate to="/" replace />;

  function update(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  async function submit(event) {
    event.preventDefault();
    setError('');
    setBusy(true);
    try {
      if (registering) {
        await register({ name: form.name, email: form.email, password: form.password, setupKey: form.setupKey });
      } else {
        await login({ email: form.email, password: form.password });
      }
      navigate('/');
    } catch (requestError) {
      setError(getErrorMessage(requestError));
    } finally {
      setBusy(false);
    }
  }

  return <div className="auth-page"><div className="auth-art"><div className="auth-art-brand"><div className="brand-mark"><GraduationCap size={21} /></div><span>campusly</span></div>
    <div className="art-content"><div className="art-pill"><span /> YOUR CAMPUS, IN GOOD HANDS</div><h1>Make room for<br /><em>great things.</em></h1><p>A calmer way to manage your students, courses, and the details that keep your campus moving.</p>
      <div className="art-stat"><div className="art-stat-icon"><GraduationCap size={19} /></div><div><strong>One clear view</strong><span>Everything your team needs, together.</span></div><div className="art-stat-dots">•••</div></div></div>
    <div className="art-footer">Thoughtfully made for education <span>© 2025 Campusly</span></div></div>
    <div className="auth-form-side"><div className="auth-mobile-brand"><div className="brand-mark"><GraduationCap size={20} /></div><span>campusly</span></div><form className="auth-card" onSubmit={submit}>
      <div className="auth-icon"><LockKeyhole size={20} /></div><div className="eyebrow">ADMIN WORKSPACE</div><h2>{registering ? 'Create your admin account' : 'Welcome back'}</h2><p className="auth-subtitle">{registering ? 'Register for administrator access to your campus.' : 'Sign in to pick up where you left off.'}</p>
      {setupCheckError && <div className="notice notice-error" role="alert">Could not check administrator setup status: {setupCheckError}</div>}
      {error && <div className="notice notice-error" role="alert">{error}</div>}
      {registering && <>
        <label>Full name<input name="name" type="text" value={form.name} onChange={update} placeholder="Campus administrator" autoComplete="name" maxLength="100" required /></label>
      </>}
      <label>Email address<input name="email" type="email" value={form.email} onChange={update} placeholder="you@school.edu" autoComplete="email" required /></label>
      <label>Password<input name="password" type="password" value={form.password} onChange={update} placeholder={registering ? 'At least 10 characters' : 'Your password'} autoComplete={registering ? 'new-password' : 'current-password'} minLength={registering ? 10 : undefined} required /></label>
      {registering && <label>Administrator registration key<input name="setupKey" type="password" value={form.setupKey} onChange={update} placeholder="Provided by your system owner" autoComplete="off" required /><span className="auth-help">Anyone with this private key can create an admin account. Ask the system owner for it.</span></label>}
      <button className="button button-primary auth-submit" disabled={busy}>{busy ? 'Please wait…' : registering ? 'Create admin account' : 'Sign in'} {!busy && <ArrowRight size={17} />}</button>
      {registrationAvailable && <button className="auth-mode-toggle" type="button" disabled={busy} onClick={() => { setError(''); setRegistering(!registering); }}>{registering ? 'Already have an account? Sign in' : 'Need admin access? Register an account'}</button>}
    </form><div className="auth-footnote">Secure access for your campus administration</div></div></div>;
}
