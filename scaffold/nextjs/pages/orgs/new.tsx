import { useState } from 'react'
import { supabase } from '../../lib/supabaseClient'

export default function NewOrg() {
  const [name, setName] = useState('')
  const [shortCode, setShortCode] = useState('')
  const [msg, setMsg] = useState('')

  async function createOrg() {
    const user = (await supabase.auth.getUser()).data.user
    if (!user) { setMsg('Please sign in first'); return }

    const { error } = await supabase.from('organizations').insert([{ name, short_code: shortCode }])
    if (error) setMsg(error.message)
    else setMsg('Organization created')
  }

  return (
    <div style={{padding:24,fontFamily:'sans-serif'}}>
      <h2>Create Organization</h2>
      <input placeholder="Organization name" value={name} onChange={e=>setName(e.target.value)} />
      <br/>
      <input placeholder="short code (unique)" value={shortCode} onChange={e=>setShortCode(e.target.value)} />
      <br/>
      <button onClick={createOrg}>Create</button>
      <p>{msg}</p>
    </div>
  )
}
