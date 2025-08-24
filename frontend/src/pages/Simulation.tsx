
import { useState } from 'react'
import { simulateCommittee } from '../api'
export default function Simulation({ caseId }: { caseId: string }) {
  const [questions, setQuestions] = useState<string[]>([])
  async function onSim() { const res = await simulateCommittee(caseId); setQuestions(res.questions || []) }
  return (
    <div className='card'>
      <h2>סימולציית ועדה</h2>
      <button onClick={onSim}>התחל סימולציה</button>
      <ol>{questions.map((q, i) => (<li key={i}>{q}</li>))}</ol>
    </div>
  )
}
