import { useState } from 'react'
import { supabase } from '../lib/supabaseClient'

export default function AuthPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')

  async function signUp() {
    const { error } = await supabase.auth.signUp({ email, password })
    if (error) setMessage(error.message)
    else setMessage('Check your email for a confirmation link')
  }

  async function signIn() {
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) setMessage(error.message)
    else setMessage('Signed in')
  }

  async function signOut() {
    await supabase.auth.signOut()
    setMessage('Signed out')
  }

  return (
    <div style={{padding:24,fontFamily:'sans-serif'}}>
      <h2>Auth</h2>
      <input placeholder="email" value={email} onChange={e=>setEmail(e.target.value)} />
      <br/>
      <input placeholder="password" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
      <br/>
      <button onClick={signUp}>Sign up</button>
      <button onClick={signIn}>Sign in</button>
      <button onClick={signOut}>Sign out</button>
      <p>{message}</p>
    </div>
  )
}
