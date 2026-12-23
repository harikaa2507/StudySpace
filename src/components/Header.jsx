import { useState } from 'react'
import { NavLink, useLocation } from 'react-router'

const PAGES = [
  { to: '/', label: 'Study Room' },
  { to: '/ambience', label: 'Ambience' },
  { to: '/shelf', label: 'My Shelf' },
  { to: '/progress', label: 'Progress' },
  { to: '/profile', label: 'Profile' },
  { to: '/focus', label: 'Focus Room' },
]

function Header() {
  const isHome = useLocation().pathname === '/'  
  const [open, setOpen] = useState(false)
  const today = new Date().toLocaleDateString('en-IN', {
    weekday: 'long', day: 'numeric', month: 'long',
  })

  return (
      <header className={isHome ? 'header hero' : 'header'}>
      <div>
        <h1>StudySpace.</h1>
        <p>Your little world of focus</p>
      </div>
      <span>{today}</span>

      <div className="menu">
        <button onClick={() => setOpen(!open)} aria-expanded={open}>
          ☰ Menu
        </button>
        {open && (
          <nav className="dropdown">
            {PAGES.map((page) => (
              <NavLink key={page.to} to={page.to} onClick={() => setOpen(false)}>
                {page.label}
              </NavLink>
            ))}
          </nav>
        )}
      </div>
    </header>
  )
}

export default Header