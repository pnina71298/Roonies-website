import { NavLink } from 'react-router-dom'
import { siteContent } from '../config/siteConfig'

const navigation = [
  { to: '/', label: 'בית', end: true },
  { to: '/jewelry', label: 'תכשיטים' },
  { to: '/art', label: 'פריטי אומנות' },
  { to: '/tours', label: 'סיורי ליקוט' },
  { to: '/contact', label: 'על היוצרת / יצירת קשר' },
]

export default function Header() {
  return (
    <header className="site-header">
      <NavLink className="brand" to="/" aria-label="חזרה לעמוד הבית">
        {siteContent.brandName}
      </NavLink>
      <nav aria-label="ניווט ראשי">
        {navigation.map(({ to, label, end }) => (
          <NavLink key={to} to={to} end={end} className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
            {label}
          </NavLink>
        ))}
      </nav>
    </header>
  )
}
