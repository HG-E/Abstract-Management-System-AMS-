import { useEffect, useState } from 'react'

export default function AdminJobs() {
  const [jobs, setJobs] = useState<any[]>([])

  useEffect(() => {
    fetch('/api/admin/jobs').then(r => r.json()).then(j => setJobs(j.rows || []))
  }, [])

  return (
    <div style={{padding:24,fontFamily:'sans-serif'}}>
      <h2>Admin: Anonymization Jobs (failures)</h2>
      <table style={{width:'100%',borderCollapse:'collapse'}}>
        <thead>
          <tr><th>Time</th><th>Action</th><th>Object</th><th>Metadata</th></tr>
        </thead>
        <tbody>
          {jobs.map((row)=> (
            <tr key={row.id} style={{borderTop:'1px solid #ddd'}}>
              <td>{new Date(row.created_at).toLocaleString()}</td>
              <td>{row.action}</td>
              <td>{row.object_type} / {row.object_id}</td>
              <td><pre style={{whiteSpace:'pre-wrap'}}>{JSON.stringify(row.metadata)}</pre></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
