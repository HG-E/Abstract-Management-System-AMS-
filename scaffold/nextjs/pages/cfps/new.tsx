import { useState } from 'react'
import { supabase } from '../../lib/supabaseClient'

export default function NewCFP() {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [msg, setMsg] = useState('')

  async function create() {
    const user = (await supabase.auth.getUser()).data.user
    if (!user) { setMsg('Sign in first'); return }

    // For MVP we assume user's organization is the first org; in prod use proper org onboarding
    const org = await supabase.from('organizations').select('*').limit(1).maybeSingle()
    if (org.error || !org.data) { setMsg('No organization found — create one first'); return }

    const { error } = await supabase.from('conferences').insert([{ organization_id: org.data.id, name: title, short_code: title.toLowerCase().replace(/[^a-z0-9]+/g,'-') }])
    if (error) setMsg(error.message)
    else setMsg('CFP created')
  }

  return (
    <div style={{padding:24,fontFamily:'sans-serif'}}>
      <h2>Create CFP (Conference)</h2>
      <input placeholder="Title" value={title} onChange={e=>setTitle(e.target.value)} />
      <br/>
      <textarea placeholder="Description" value={description} onChange={e=>setDescription(e.target.value)} />
      <br/>
      <button onClick={create}>Create</button>
      <p>{msg}</p>
    </div>
  )
}
