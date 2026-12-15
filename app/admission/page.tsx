'use client'
import { useState } from 'react'
import { supabase } from '../../lib/supabase'

export default function Admission() {
  const [form, setForm] = useState({
    full_name: '', phone: '', email: '', programme: 'Diploma in Theology',
    state_of_origin: '', church_name: '', qualification: ''
  })
  const [success, setSuccess] = useState(false)

  const handleSubmit = async (e: any) => {
    e.preventDefault()
    const { error } = await supabase.from('applications').insert([form])
    if (!error) setSuccess(true)
  }

  return (
    <main style={{ fontFamily: 'sans-serif', padding: '40px 20px', maxWidth: '700px', margin: '0 auto' }}>
      <h1>Admission</h1>
      <h2>Admission Requirements</h2>
      <p><b>Age Limit:</b> Not less than 18 years as at 1st August of the year of entry.</p>
      <p><b>Diploma:</b> Five credits in WASC/GCE & SSCE/NECO including English.</p>
      <p><b>Certificate:</b> Senior Secondary School Certificate and not less than 25 years of age.</p>
      <h2>Apply Online</h2>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <input required placeholder="Full Name" style={{ padding: '12px', border: '1px solid #ccc', borderRadius: '8px' }} onChange={e => setForm({...form, full_name: e.target.value})} />
        <input required placeholder="Phone Number" style={{ padding: '12px', border: '1px solid #ccc', borderRadius: '8px' }} onChange={e => setForm({...form, phone: e.target.value})} />
        <input placeholder="Email" style={{ padding: '12px', border: '1px solid #ccc', borderRadius: '8px' }} onChange={e => setForm({...form, email: e.target.value})} />
        <select style={{ padding: '12px', border: '1px solid #ccc', borderRadius: '8px' }} onChange={e => setForm({...form, programme: e.target.value})}>
          <option>Diploma in Theology</option>
          <option>Certificate in Theology and Missions</option>
        </select>
        <input placeholder="State of Origin" style={{ padding: '12px', border: '1px solid #ccc', borderRadius: '8px' }} onChange={e => setForm({...form, state_of_origin: e.target.value})} />
        <input placeholder="Church Name" style={{ padding: '12px', border: '1px solid #ccc', borderRadius: '8px' }} onChange={e => setForm({...form, church_name: e.target.value})} />
        <input placeholder="Qualification" style={{ padding: '12px', border: '1px solid #ccc', borderRadius: '8px' }} onChange={e => setForm({...form, qualification: e.target.value})} />
        <button style={{ background: '#0A1F44', color: 'white', padding: '14px', borderRadius: '8px', border: 'none' }}>Submit Application</button>
        {success && <p style={{ color: 'green' }}>Application submitted successfully. We will contact you.</p>}
      </form>
    </main>
  )
}
