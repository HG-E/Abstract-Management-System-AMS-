import type { NextApiRequest, NextApiResponse } from 'next'
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL as string
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY as string
const supabaseServer = createClient(supabaseUrl, serviceRoleKey)

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  // For simplicity this endpoint returns recent anonymize failures/successes from audit_logs
  try {
    const { data, error } = await supabaseServer.from('audit_logs').select('*').order('created_at', { ascending: false }).limit(200)
    if (error) return res.status(500).json({ error: error.message })
    return res.status(200).json({ rows: data })
  } catch (err: any) {
    return res.status(500).json({ error: err.message })
  }
}
