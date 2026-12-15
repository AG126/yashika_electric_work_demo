import { useState } from 'react'
import { NavLink, Outlet, Link, useNavigate, useLocation } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import Icon from '../components/Icon.jsx'
import Logo from '../components/Logo.jsx'
import ConfirmDialog from '../components/ConfirmDialog.jsx'
import { runAuthTransition } from '../components/transitionBus.js'
import LanguageSwitcher from '../components/LanguageSwitcher.jsx'
import { useAuth } from '../context/AuthContext.jsx'

// First 4 sit on the mobile bottom bar. Everything after goes into the "More" sheet.
// Add new admin sections to this list (and a label in src/i18n/locales/*.json under admin.menu)
// and they land in "More" automatically.
const MENU = [
  { to: '/admin', key: 'dashboard', icon: 'grid', end: true },
  { to: '/admin/enquiries', key: 'enquiries', icon: 'inbox' },
  { to: '/admin/projects', key: 'projects', icon: 'briefcase' },
  { to: '/admin/manpower', key: 'manpower', icon: 'users' },
  { to: '/admin/payments', key: 'payments', icon: 'wallet' },
  { to: '/admin/quotation', key: 'quotation', icon: 'file' },
  { to: '/admin/gallery', key: 'gallery', icon: 'image' },
  { to: '/admin/site', key: 'site', icon: 'edit' },
]
const MAIN = MENU.slice(0, 4)
const EXTRA = MENU.slice(4)

export default function AdminLayout() {
  const { t } = useTranslation()
  const { logout } = useAuth()
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const [more, setMore] = useState(false)
  const [confirmOut, setConfirmOut] = useState(false)

  const askLogout = () => {
    setMore(false)
    setConfirmOut(true)
  }
  const doLogout = () => {
    setConfirmOut(false)
    setMore(false)
    runAuthTransition('logout', () => {
      logout()
      navigate('/admin/login')
    })
  }
  const moreActive = EXTRA.some((m) => pathname.startsWith(m.to))
  const label = (m) => t(`admin.menu.${m.key}`)

  return (
    <div className="admin">
      <aside className="side">
        <Link to="/" className="side-logo" aria-label={t('aria.home')}><Logo /></Link>
        <nav>
          {MENU.map((m) => (
            <NavLink key={m.to} to={m.to} end={m.end} className={({ isActive }) => (isActive ? 'active' : '')}>
              <Icon name={m.icon} size={20} /> {label(m)}
            </NavLink>
          ))}
        </nav>
        <button className="side-out" onClick={askLogout}>
          <Icon name="logout" size={20} /> {t('admin.logout')}
        </button>
      </aside>

      <div className="admin-main">
        <div className="admin-top">
          <div className="admin-top-left">
            <Link to="/" className="admin-top-logo" aria-label={t('aria.home')}><Logo /></Link>
            <strong>{t('admin.panel')}</strong>
          </div>
          <div className="admin-top-right">
            <LanguageSwitcher />
            <Link to="/" className="small">{t('admin.viewSite')}</Link>
          </div>
        </div>
        <div className="admin-body">
          <Outlet />
        </div>
      </div>

      <nav className="bottom-bar">
        {MAIN.map((m) => (
          <NavLink key={m.to} to={m.to} end={m.end} className={({ isActive }) => (isActive ? 'active' : '')} onClick={() => setMore(false)}>
            <Icon name={m.icon} size={22} />
            <span>{label(m)}</span>
          </NavLink>
        ))}
        <button className={moreActive || more ? 'active' : ''} onClick={() => setMore((v) => !v)} aria-expanded={more}>
          <Icon name="more" size={22} />
          <span>{t('admin.more')}</span>
        </button>
      </nav>

      {more && (
        <div className="sheet-back" onClick={() => setMore(false)}>
          <div className="sheet" onClick={(e) => e.stopPropagation()}>
            {EXTRA.map((m) => (
              <NavLink key={m.to} to={m.to} className={({ isActive }) => (isActive ? 'active' : '')} onClick={() => setMore(false)}>
                <Icon name={m.icon} size={20} /> {label(m)}
              </NavLink>
            ))}
            <button onClick={askLogout}>
              <Icon name="logout" size={20} /> {t('admin.logout')}
            </button>
          </div>
        </div>
      )}
      <ConfirmDialog
        open={confirmOut}
        title={t('auth.confirmTitle')}
        text={t('auth.confirmText')}
        confirmLabel={t('auth.confirmYes')}
        cancelLabel={t('auth.cancel')}
        onConfirm={doLogout}
        onCancel={() => setConfirmOut(false)}
      />
    </div>
  )
}
