import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api } from '../api.js';
import { useAuth } from '../AuthContext.jsx';
export default function Register() {
  const [form,setForm] = useState({name:'',email:'',password:''}); const [error,setError] = useState(''); const [busy,setBusy] = useState(false);
  const {login} = useAuth(); const navigate = useNavigate();
  async function submit(e) { e.preventDefault(); setError(''); setBusy(true);
    try { const data = await api('/auth/register',{method:'POST',body:JSON.stringify(form)}); login(data); navigate('/report'); }
    catch(err) { setError(err.message); } finally { setBusy(false); }
  }
  return <main className="auth-card"><h1>Create account</h1><p>Join your community's cleaner streets effort.</p>
    <form onSubmit={submit}><label>Full name<input required minLength="2" value={form.name} onChange={e=>setForm({...form,name:e.target.value})}/></label>
    <label>Email<input type="email" required value={form.email} onChange={e=>setForm({...form,email:e.target.value})}/></label>
    <label>Password<input type="password" required minLength="6" value={form.password} onChange={e=>setForm({...form,password:e.target.value})}/></label>
    {error && <p className="error">{error}</p>}<button disabled={busy}>{busy?'Creating…':'Register'}</button></form>
    <p className="muted">Already registered? <Link to="/login">Login</Link></p></main>;
}
