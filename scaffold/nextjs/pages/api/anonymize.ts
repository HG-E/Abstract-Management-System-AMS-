import type { NextApiRequest, NextApiResponse } from 'next'
import { anonymizeStorageFile } from '../../lib/anonymize'

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' })
  const { storage_path } = req.body
  if (!storage_path) return res.status(400).json({ error: 'storage_path required' })

  try {
    const result = await anonymizeStorageFile(storage_path)
    return res.status(200).json({ ok: true, ...result })
  } catch (err: any) {
    return res.status(500).json({ error: err.message })
  }
}
