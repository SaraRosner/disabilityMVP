
import { useEffect, useState } from 'react'
import { listDocs, uploadDoc } from '../api'
export default function Upload({ caseId }: { caseId: string }) {
  const [docs, setDocs] = useState<any[]>([])
  const [file, setFile] = useState<File | null>(null)
  async function refresh() { const res = await listDocs(caseId); setDocs(res.documents || []) }
  useEffect(() => { refresh() }, [caseId])
  async function onUpload() {
    if (!file) return
    await uploadDoc(caseId, file); setFile(null); await refresh()
  }
  return (
    <div className='card'>
      <h2>העלאת מסמכים</h2>
      <input type='file' onChange={e => setFile(e.target.files?.[0] || null)} />
      <button onClick={onUpload} style={{marginTop:'.5rem'}}>העלה</button>
      <div>
        <h3>מסמכים בתיק</h3>
        {docs.map((d, i) => (
          <div key={i} className='card'>
            <div><strong>{d.filename}</strong></div>
            <div className='muted'>ציון איכות (דמה): {d.quality_score}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
