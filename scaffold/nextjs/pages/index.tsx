import Link from 'next/link'

export default function Home() {
  return (
    <main style={{padding:32,fontFamily:'sans-serif'}}>
      <h1>AMS — Abstract Management System (MVP scaffold)</h1>
      <p>API-first, embeddable AMS prototype (Next.js + Supabase)</p>
      <ul>
        <li><Link href="/auth">Sign up / Sign in</Link></li>
        <li><Link href="/orgs/new">Create Organization</Link></li>
        <li><Link href="/cfps/new">Create CFP</Link></li>
        <li><Link href="/submissions/new">New Submission</Link></li>
      </ul>
    </main>
  )
}
