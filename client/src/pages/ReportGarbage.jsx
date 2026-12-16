import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../api.js';
const initial = {area:'',landmark:'',description:'',wasteType:'Household'};
export default function ReportGarbage() {
  const [form,setForm] = useState(initial); const [error,setError] = useState(''); const [success,setSuccess] = useState(''); const [busy,setBusy] = useState(false); const navigate = useNavigate();
  function change(e){setForm({...form,[e.target.name]:e.target.value});}
  async function submit(e){e.preventDefault();setError('');setSuccess('');setBusy(true);
    try{await api('/reports',{method:'POST',body:JSON.stringify(form)});setForm(initial);setSuccess('Your report was submitted successfully.');}
    catch(err){setError(err.message);}finally{setBusy(false);}
  }
  return <main className="page narrow"><h1>Report a garbage problem</h1><p className="muted">Tell the municipality where waste needs attention.</p>
    <form className="panel form-grid" onSubmit={submit}><label>Area<input name="area" required maxLength="100" value={form.area} onChange={change} placeholder="e.g. Gandhi Nagar"/></label>
    <label>Nearby landmark<input name="landmark" required maxLength="100" value={form.landmark} onChange={change} placeholder="e.g. Near bus stop"/></label>
    <label>Waste type<select name="wasteType" value={form.wasteType} onChange={change}><option>Household</option><option>Plastic</option><option>Construction</option><option>Other</option></select></label>
    <label>Description<textarea name="description" required minLength="10" maxLength="1000" rows="5" value={form.description} onChange={change} placeholder="Describe the garbage problem (at least 10 characters)"/></label>
    {error&&<p className="error">{error}</p>}{success&&<p className="success">{success} <button type="button" className="text-action" onClick={()=>navigate('/my-reports')}>View my reports</button></p>}
    <button disabled={busy}>{busy?'Submitting…':'Submit report'}</button></form></main>;
}
