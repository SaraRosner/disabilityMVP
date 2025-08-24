
import { useEffect, useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import Nav from './components/Nav'
import Onboarding from './pages/Onboarding'
import Intake from './pages/Intake'
import Dashboard from './pages/Dashboard'
import Upload from './pages/Upload'
import PhysicianLetter from './pages/PhysicianLetter'
import Simulation from './pages/Simulation'
import ExportPage from './pages/ExportPage'
import { createCase } from './api'
export default function App() {
  const [caseId, setCaseId] = useState<string | null>(localStorage.getItem('caseId'))
  useEffect(() => { if (!caseId) { (async () => {
    const id = await createCase(); localStorage.setItem('caseId', id); setCaseId(id);
  })() } }, [caseId])
  if (!caseId) return <div className='container'><p>יוצר תיק...</p></div>
  return (
    <div dir='rtl'>
      <Nav />
      <div className='container'>
        <Routes>
          <Route path='/' element={<Dashboard caseId={caseId} />} />
          <Route path='/onboarding' element={<Onboarding />} />
          <Route path='/intake' element={<Intake caseId={caseId} />} />
          <Route path='/upload' element={<Upload caseId={caseId} />} />
          <Route path='/letter' element={<PhysicianLetter caseId={caseId} />} />
          <Route path='/simulation' element={<Simulation caseId={caseId} />} />
          <Route path='/export' element={<ExportPage caseId={caseId} />} />
        </Routes>
      </div>
    </div>
  )
}
