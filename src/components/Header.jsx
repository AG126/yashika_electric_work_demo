import { useState } from 'react'
import { NavLink, Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import Logo from './Logo.jsx'
import Icon from './Icon.jsx'
import LanguageSwitcher from './LanguageSwitcher.jsx'

const LINKS = [
  { to: '/', key: 'home', end: true },
  { to: '/services', key: 'services' },
  { to: '/projects', key: 'projects' },
  { to: '/work', key: 'work' },
  { to: '/videos', key: 'videos' },
  { to: '/blog', key: 'blog' },
  { to: '/quote', key: 'quote' },
]

export default function Header() {
  const { t } = useTranslation()
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)

  return (
    <header className="header">
      <div className="container header-in">
        <Link to="/" className="brand" onClick={close} aria-label={t('aria.home')}>
          <Logo sparks />
        </Link>
        <nav className={`nav ${open ? 'open' : ''}`}>
          {LINKS.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.end} onClick={close} className={({ isActive }) => (isActive ? 'active' : '')}>
              {t(`nav.${l.key}`)}
            </NavLink>
          ))}
          <Link to="/admin/login" className="btn btn-sm btn-outline nav-admin" onClick={close}>
            {t('nav.admin')}
          </Link>
        </nav>
        <div className="header-tools">
          <LanguageSwitcher />
          <button className="menu-btn" onClick={() => setOpen((o) => !o)} aria-label={t('aria.menu')} aria-expanded={open}>
            <Icon name={open ? 'close' : 'menu'} size={26} />
          </button>
        </div>
      </div>
    </header>
  )
}
