'use client'
import { useEffect, useState } from 'react'
import { supabase } from '../../lib/supabase'

export default function Admin() {
  const [apps, setApps] = useState<any[]>([])

  useEffect(() => {
    const load = async () => {
      const { data } = await supabase.from('applications').select('*').order('created_at', { ascending: false })
      if (data) setApps(data)
    }
    load()
  }, [])

  return (
    <main style={{ fontFamily: 'sans-serif', padding: '40px 20px', maxWidth: '900px', margin: '0 auto' }}>
      <h1>Admin Dashboard - Applications</h1>
      <p>Total Applications: {apps.length}</p>
      {apps.map((a) => (
        <div key={a.id} style={{ border: '1px solid #ddd', padding: '15px', borderRadius: '10px', marginBottom: '12px' }}>
          <p><b>{a.full_name}</b> - {a.programme}</p>
          <p>Phone: {a.phone} | Email: {a.email}</p>
          <p>State: {a.state_of_origin} | Church: {a.church_name}</p>
          <p>Qualification: {a.qualification}</p>
          <p style={{ fontSize: '12px', color: '#666' }}>{a.created_at}</p>
        </div>
      ))}
      {apps.length === 0 && <p>No applications yet.</p>}
    </main>
  )
}
