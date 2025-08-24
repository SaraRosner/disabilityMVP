
import { useEffect, useState } from 'react'
import { getCase } from '../api'
export default function Dashboard({ caseId }: { caseId: string }) {
  const [data, setData] = useState<any>(null)
  useEffect(() => { (async () => setData(await getCase(caseId)))() }, [caseId])
  return (
    <div className='card'>
      <h2>דשבורד</h2>
      <p className='muted'>מספר תיק: {caseId}</p>
      <pre style={{whiteSpace:'pre-wrap'}}>{JSON.stringify(data, null, 2)}</pre>
    </div>
  )
}
