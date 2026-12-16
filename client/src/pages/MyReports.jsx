import { useEffect, useState } from 'react';
import { api } from '../api.js';
import ReportsTable from '../components/ReportsTable.jsx';
const empty = {area:'',landmark:'',description:'',wasteType:'Household'};
export default function MyReports() {
  const [reports,setReports]=useState([]);const [error,setError]=useState('');const [editing,setEditing]=useState(null);const [form,setForm]=useState(empty);
  async function load(){try{setReports(await api('/reports'));setError('');}catch(e){setError(e.message);}}
  useEffect(()=>{load();},[]);
  async function remove(id){if(!confirm('Delete this report?'))return;try{await api(`/reports/${id}`,{method:'DELETE'});load();}catch(e){setError(e.message);}}
  function startEdit(r){setEditing(r._id);setForm({area:r.area,landmark:r.landmark,description:r.description,wasteType:r.wasteType});}
  async function save(e){e.preventDefault();try{await api(`/reports/${editing}`,{method:'PUT',body:JSON.stringify(form)});setEditing(null);load();}catch(e){setError(e.message);}}
  return <main className="page"><div className="page-heading"><div><h1>My Reports</h1><p className="muted">Track the collection status of your reports.</p></div><a className="button-link" href="/report">+ New report</a></div>
    {error&&<p className="error">{error}</p>}
    {editing&&<form className="panel edit-form" onSubmit={save}><h2>Edit report</h2>
      <label>Area<input required value={form.area} onChange={e=>setForm({...form,area:e.target.value})}/></label><label>Landmark<input required value={form.landmark} onChange={e=>setForm({...form,landmark:e.target.value})}/></label>
      <label>Waste type<select value={form.wasteType} onChange={e=>setForm({...form,wasteType:e.target.value})}><option>Household</option><option>Plastic</option><option>Construction</option><option>Other</option></select></label>
      <label>Description<textarea required minLength="10" value={form.description} onChange={e=>setForm({...form,description:e.target.value})}/></label>
      <button>Save changes</button> <button type="button" className="secondary" onClick={()=>setEditing(null)}>Cancel</button></form>}
    <section className="panel"><ReportsTable reports={reports} onDelete={remove} onEdit={startEdit}/></section></main>;
}
