
import { useState } from 'react'
import { submitIntake } from '../api'
export default function Intake({ caseId }: { caseId: string }) {
  const [adl, setAdl] = useState({ הליכה: '', מדרגות: '', רחצה: '', לבוש: '', עבודה: '' })
  const [conditions, setConditions] = useState('סכרת, כאבי גב')
  const [status, setStatus] = useState<string>('')
  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    const payload = { adl, conditions: conditions.split(',').map(s => s.trim()), work_ability: adl['עבודה'] }
    await submitIntake(caseId, payload)
    setStatus('נשמר בהצלחה')
  }
  return (
    <form className='card' onSubmit={onSubmit}>
      <h2>קליטה (Intake)</h2>
      <div className='row'>
        <div><label>הליכה</label><input value={adl.הליכה} onChange={e => setAdl({ ...adl, הליכה: e.target.value })} /></div>
        <div><label>מדרגות</label><input value={adl.מדרגות} onChange={e => setAdl({ ...adl, מדרגות: e.target.value })} /></div>
        <div><label>רחצה</label><input value={adl.רחצה} onChange={e => setAdl({ ...adl, רחצה: e.target.value })} /></div>
        <div><label>לבוש</label><input value={adl.לבוש} onChange={e => setAdl({ ...adl, לבוש: e.target.value })} /></div>
        <div className='row-1'><label>עבודה</label><input value={adl.עבודה} onChange={e => setAdl({ ...adl, עבודה: e.target.value })} /></div>
      </div>
      <div className='row-1'>
        <label>אבחנות / מצבים רפואיים (מופרדים בפסיק)</label>
        <input value={conditions} onChange={e => setConditions(e.target.value)} />
      </div>
      <button type='submit'>שמור</button>
      {status && <p className='muted'>{status}</p>}
    </form>
  )
}
