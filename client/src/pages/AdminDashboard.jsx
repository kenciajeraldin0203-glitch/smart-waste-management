import { useEffect, useMemo, useState } from 'react';
import { api } from '../api.js';
import ReportsTable from '../components/ReportsTable.jsx';
export default function AdminDashboard() {
  const [reports,setReports]=useState([]);const [filter,setFilter]=useState('All');const [error,setError]=useState('');
  async function load(){try{setReports(await api('/reports'));setError('');}catch(e){setError(e.message);}}
  useEffect(()=>{load();},[]);
  const counts=useMemo(()=>({Reported:reports.filter(r=>r.status==='Reported').length,'In Progress':reports.filter(r=>r.status==='In Progress').length,Collected:reports.filter(r=>r.status==='Collected').length}),[reports]);
  const visible=filter==='All'?reports:reports.filter(r=>r.status===filter);
  async function status(id,value){try{await api(`/reports/${id}/status`,{method:'PATCH',body:JSON.stringify({status:value})});load();}catch(e){setError(e.message);}}
  async function remove(id){if(!confirm('Delete this report permanently?'))return;try{await api(`/reports/${id}`,{method:'DELETE'});load();}catch(e){setError(e.message);}}
  return <main className="page"><div className="page-heading"><div><h1>Admin Dashboard</h1><p className="muted">Monitor community waste collection requests.</p></div></div>
    {error&&<p className="error">{error}</p>}
    <section className="stats"><article><span>Reported</span><strong>{counts.Reported}</strong></article><article><span>In Progress</span><strong>{counts['In Progress']}</strong></article><article><span>Collected</span><strong>{counts.Collected}</strong></article><article><span>Total reports</span><strong>{reports.length}</strong></article></section>
    <section className="panel"><div className="table-heading"><h2>All reports</h2><select value={filter} onChange={e=>setFilter(e.target.value)}><option>All</option><option>Reported</option><option>In Progress</option><option>Collected</option></select></div>
      <ReportsTable reports={visible} admin onStatus={status} onDelete={remove}/></section></main>;
}
