import { useState } from 'react'
import { supabase } from '../../lib/supabaseClient'

export default function NewSubmission() {
  const [title, setTitle] = useState('')
  const [abstractText, setAbstractText] = useState('')
  const [authorsJson, setAuthorsJson] = useState('[{"name":"Alice","affiliation":"Org"}]')
  const [file, setFile] = useState<File | null>(null)
  const [msg, setMsg] = useState('')

  async function uploadAndSubmit() {
    const user = (await supabase.auth.getUser()).data.user
    if (!user) { setMsg('Sign in first'); return }

    if (!file) { setMsg('Select a file'); return }

    // upload file to storage 'submissions' bucket
    const filePath = `${user.id}/${Date.now()}_${file.name}`
    const { error: uploadError } = await supabase.storage.from('submissions').upload(filePath, file)
    if (uploadError) { setMsg('Upload error: '+uploadError.message); return }

    // call server API to create submission record
    const res = await fetch('/api/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, abstract_text: abstractText, authors: JSON.parse(authorsJson), storage_path: filePath })
    })
    const j = await res.json()
    if (!res.ok) setMsg('Error: '+j.error)
    else setMsg('Submission created: '+j.id)
  }

  return (
    <div style={{padding:24,fontFamily:'sans-serif'}}>
      <h2>New Submission</h2>
      <input placeholder="Title" value={title} onChange={e=>setTitle(e.target.value)} />
      <br/>
      <textarea placeholder="Abstract" value={abstractText} onChange={e=>setAbstractText(e.target.value)} />
      <br/>
      <textarea placeholder='Authors JSON e.g. [{"name":"Alice","affiliation":"Org"}]' value={authorsJson} onChange={e=>setAuthorsJson(e.target.value)} style={{width:'100%',height:120}} />
      <br/>
      <input type="file" onChange={e=>setFile(e.target.files?.[0] ?? null)} />
      <br/>
      <button onClick={uploadAndSubmit}>Upload & Submit</button>
      <p>{msg}</p>
    </div>
  )
}
