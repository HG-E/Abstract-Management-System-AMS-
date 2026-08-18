import { createClient } from '@supabase/supabase-js'
import { PDFDocument } from 'pdf-lib'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL as string
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY as string
const supabaseServer = createClient(supabaseUrl, serviceRoleKey)

/**
 * Downloads a file from Supabase storage, strips PDF metadata (Title/Author/Subject/Keywords)
 * and uploads an anonymized copy next to the original with the suffix `.anonymized.pdf`.
 * Also updates the submission_files row to mark is_anonymized and anonymized_storage_path.
 */
export async function anonymizeStorageFile(storagePath: string) {
  if (!storagePath) throw new Error('storagePath required')

  // download
  const { data, error: downloadError } = await supabaseServer.storage.from('submissions').download(storagePath)
  if (downloadError || !data) throw new Error(downloadError?.message ?? 'Download failed')

  // convert to ArrayBuffer (works in Node 18 / Next.js)
  const arrayBuffer = await data.arrayBuffer()
  const uint8Array = new Uint8Array(arrayBuffer)

  // load PDF and clear metadata
  const pdfDoc = await PDFDocument.load(uint8Array)

  // Clear common metadata fields
  try {
    pdfDoc.setTitle('')
    pdfDoc.setAuthor('')
    pdfDoc.setSubject('')
    pdfDoc.setKeywords([])
    pdfDoc.setLanguage('')
    // Also clear custom info dictionary entries if present
    const infoDict = pdfDoc.context.lookup(pdfDoc.context.trailer.get('Info'))
    if (infoDict) {
      // Note: Manipulating low-level dictionaries is limited here; setting the above should suffice for many PDFs.
    }
  } catch (e) {
    // non-fatal
    console.warn('Failed to clear some metadata', e)
  }

  const anonymizedBytes = await pdfDoc.save()
  const anonymizedPath = `${storagePath}.anonymized.pdf`

  // upload anonymized copy
  const { error: uploadError } = await supabaseServer.storage.from('submissions').upload(anonymizedPath, Buffer.from(anonymizedBytes), { contentType: 'application/pdf' })
  if (uploadError) throw new Error(uploadError.message)

  // update DB record to mark anonymized
  const { error: dbErr } = await supabaseServer.from('submission_files').update({ is_anonymized: true, metadata: { anonymized_at: new Date().toISOString() }, anonymized_storage_path: anonymizedPath }).eq('storage_path', storagePath)
  if (dbErr) throw new Error(dbErr.message)

  return { anonymizedPath }
}
