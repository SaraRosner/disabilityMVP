
import { Link } from 'react-router-dom'
export default function Nav() {
  return (
    <header>
      <nav className='container'>
        <Link to='/'>דשבורד</Link>
        <Link to='/intake'>קליטה (Intake)</Link>
        <Link to='/upload'>העלאת מסמכים</Link>
        <Link to='/letter'>מכתב לרופא</Link>
        <Link to='/simulation'>סימולציית ועדה</Link>
        <Link to='/export'>יצוא תיק</Link>
      </nav>
    </header>
  )
}
