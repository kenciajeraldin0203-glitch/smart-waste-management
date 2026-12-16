export default function ReportsTable({ reports, admin = false, onStatus, onDelete, onEdit }) {
  if (!reports.length) return <div className="empty">No reports found.</div>;
  return <div className="table-wrap"><table><thead><tr><th>Location</th><th>Waste</th><th>Description</th>{admin&&<th>Reported by</th>}<th>Date</th><th>Status</th><th>Actions</th></tr></thead>
    <tbody>{reports.map(r=><tr key={r._id}><td><strong>{r.area}</strong><small>{r.landmark}</small></td><td>{r.wasteType}</td><td className="description-cell">{r.description}</td>
      {admin&&<td>{r.reportedBy?.name || 'User'}<small>{r.reportedBy?.email}</small></td>}
      <td>{new Date(r.reportedAt).toLocaleDateString()}</td><td><span className={`status ${r.status.toLowerCase().replace(' ','-')}`}>{r.status}</span></td>
      <td className="actions">{admin&&<select aria-label="Update status" value={r.status} onChange={e=>onStatus(r._id,e.target.value)}><option>Reported</option><option>In Progress</option><option>Collected</option></select>}
      {!admin&&r.status==='Reported'&&<button className="small secondary" onClick={()=>onEdit(r)}>Edit</button>}
      {(admin||r.status==='Reported')&&<button className="small danger" onClick={()=>onDelete(r._id)}>Delete</button>}</td></tr>)}</tbody></table></div>;
}
