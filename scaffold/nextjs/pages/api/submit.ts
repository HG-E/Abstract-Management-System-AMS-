import type { NextApiRequest, NextApiResponse } from 'next'
import { createClient } from '@supabase/supabase-js'
import { anonymizeStorageFile } from '../../lib/anonymize'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL as string
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY as string
const supabaseServer = createClient(supabaseUrl, serviceRoleKey)

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' })
  const { title, abstract_text, authors, storage_path } = req.body
  if (!title || !authors || !storage_path) return res.status(400).json({ error: 'Missing fields' })

  try {
    // For MVP associate to the first CFP found — in prod pass cfp_id
    const cfp = await supabaseServer.from('cfps').select('id').limit(1).maybeSingle()
    const cfp_id = cfp.data?.id ?? null

    const { data: submission, error: subErr } = await supabaseServer.from('submissions').insert([{
      cfp_id,
      title,
      abstract_text,
      authors,
      status: 'submitted'
    }]).select().maybeSingle()

    if (subErr) return res.status(500).json({ error: subErr.message })

    // create submission_files record
    await supabaseServer.from('submission_files').insert([{
      submission_id: submission.id,
      filename: storage_path.split('/').slice(-1)[0],
      storage_path,
      filetype: null,
      size: null,
      is_anonymized: false
    }])

    // Trigger anonymization asynchronously — fire-and-forget
    anonymizeStorageFile(storage_path).then(result => {
      console.log('Anonymization complete', result)
    }).catch(err => {
      console.error('Anonymization failed', err)
      // In production, push to a retry queue or record failure in audit_logs
    })

    return res.status(201).json({ id: submission.id })
  } catch (err: any) {
    return res.status(500).json({ error: err.message })
  }
}
