import { useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useAuth } from '../context/AuthContext.jsx'
import Icon from '../components/Icon.jsx'
import { runAuthTransition } from '../components/transitionBus.js'

export default function AdminLogin() {
  const { t } = useTranslation()
  const { loggedIn, verify, login } = useAuth()
  const navigate = useNavigate()
  const [mobile, setMobile] = useState('')
  const [password, setPassword] = useState('')
  const [failed, setFailed] = useState(false)
  const [busy, setBusy] = useState(false)

  if (loggedIn && !busy) return <Navigate to="/admin" replace />

  const submit = (e) => {
    e.preventDefault()
    if (busy) return
    if (!verify(mobile, password)) {
      setFailed(true)
      return
    }
    setFailed(false)
    setBusy(true)
    const started = runAuthTransition('login', () => {
      login(mobile, password)
      navigate('/admin')
    })
    if (!started) setBusy(false)
  }

  return (
    <section className="section page">
      <div className="container login-wrap">
        <form className="card form login" onSubmit={submit}>
          <div className="login-badge" aria-hidden="true"><Icon name="user" size={34} /></div>
          <h2>{t('login.title')}</h2>
          <label>
            {t('login.mobile')}
            <span className="field">
              <Icon name="user" size={20} className="field-ic" />
              <input value={mobile} onChange={(e) => setMobile(e.target.value)} inputMode="numeric" autoComplete="username" placeholder={t('login.mobile')} />
            </span>
          </label>
          <label>
            {t('login.password')}
            <span className="field">
              <Icon name="lock" size={20} className="field-ic" />
              <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="current-password" placeholder={t('login.password')} />
            </span>
          </label>
          {failed && <p className="err">{t('login.wrong')}</p>}
          <button className="btn btn-primary" type="submit" disabled={busy}>{t('login.button')}</button>
          <p className="muted small">{t('login.demo')}</p>
        </form>
      </div>
    </section>
  )
}
