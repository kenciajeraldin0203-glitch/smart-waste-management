import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api } from '../api.js';
import { useAuth } from '../AuthContext.jsx';
export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' }); const [error, setError] = useState(''); const [busy, setBusy] = useState(false);
  const { login } = useAuth(); const navigate = useNavigate();
  async function submit(e) { e.preventDefault(); setError(''); setBusy(true);
    try { const data = await api('/auth/login', { method: 'POST', body: JSON.stringify(form) }); login(data); navigate(data.user.role === 'admin' ? '/admin' : '/my-reports'); }
    catch (err) { setError(err.message); } finally { setBusy(false); }
  }
  return <main className="auth-card"><h1>Welcome back</h1><p>Log in to manage waste reports.</p>
    <form onSubmit={submit}><label>Email<input type="email" required value={form.email} onChange={e => setForm({...form,email:e.target.value})}/></label>
    <label>Password<input type="password" required minLength="6" value={form.password} onChange={e => setForm({...form,password:e.target.value})}/></label>
    {error && <p className="error">{error}</p>}<button disabled={busy}>{busy ? 'Logging in…' : 'Login'}</button></form>
    <p className="muted">New here? <Link to="/register">Create an account</Link></p></main>;
}
