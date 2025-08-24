
import { useState } from 'react'
import { exportCase } from '../api'
export default function ExportPage({ caseId }: { caseId: string }) {
  const [msg, setMsg] = useState<string>('')
  async function onExport() { const res = await exportCase(caseId); setMsg(res.message || 'בוצע') }
  return (
    <div className='card'>
      <h2>יצוא תיק</h2>
      <button onClick={onExport}>צור חבילת PDF/ZIP</button>
      {msg && <p className='muted' style={{marginTop:'.5rem'}}>{msg}</p>}
    </div>
  )
}
