import 'dotenv/config'
import { Worker } from 'bullmq'
import connection from './queues'
import { anonymizeStorageFile } from '../../scaffold/nextjs/lib/anonymize'
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY!
const supabaseServer = createClient(supabaseUrl, serviceRoleKey)

const worker = new Worker('anonymize', async job => {
  const { storage_path, submission_id, enqueued_by } = job.data
  try {
    const result = await anonymizeStorageFile(storage_path)
    await supabaseServer.from('audit_logs').insert([{
      user_id: enqueued_by || null,
      action: 'anonymize_success',
      object_type: 'submission_files',
      object_id: submission_id || null,
      metadata: { storage_path, anonymized_path: result.anonymizedPath, jobId: job.id }
    }])
    return result
  } catch (err: any) {
    await supabaseServer.from('audit_logs').insert([{
      user_id: enqueued_by || null,
      action: 'anonymize_failure',
      object_type: 'submission_files',
      object_id: submission_id || null,
      metadata: { storage_path, error: String(err?.message || err), jobId: job.id }
    }])
    throw err
  }
}, { connection })

worker.on('failed', (job, err) => {
  console.error('Job failed', job?.id, err)
})

console.log('Anonymization worker started')
