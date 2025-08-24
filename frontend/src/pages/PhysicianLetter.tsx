
import { useState } from 'react'
import { generateLetter } from '../api'
export default function PhysicianLetter({ caseId }: { caseId: string }) {
  const [draft, setDraft] = useState<string>('')
  const [conditions, setConditions] = useState('סכרת, כאבי גב')
  const [adl, setAdl] = useState({ הליכה: 'מוגבל', מדרגות: 'קושי', רחצה: 'עזרה', לבוש: 'עזרה', עבודה: 'לא מסוגל למשרה מלאה' })
  async function onGenerate() {
    const payload = { conditions: conditions.split(',').map(s => s.trim()), adl }
    const res = await generateLetter(caseId, payload); setDraft(res.draft)
  }
  return (
    <div className='card'>
      <h2>מכתב לרופא</h2>
      <div className='row-1'>
        <label>אבחנות / מצבים רפואיים (מופרדים בפסיק)</label>
        <input value={conditions} onChange={e => setConditions(e.target.value)} />
      </div>
      <button onClick={onGenerate} style={{marginTop:'.5rem'}}>צור מכתב</button>
      {draft && (<pre style={{whiteSpace:'pre-wrap', background:'#f8fafc', padding:'1rem', borderRadius:'.5rem', marginTop:'1rem'}}>{draft}</pre>)}
    </div>
  )
}
