import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import Icon from './Icon.jsx'
import { useSite } from '../context/SiteContext.jsx'
import { AUTH_EVENT, finishAuthTransition } from './transitionBus.js'

// Timeline (ms): spinner -> success tick -> open the next page behind the overlay -> fade out.
const T_DONE = 1100
const T_ACT = 1900
const T_OUT = 2500
const T_END = 2900

export default function AuthTransition() {
  const { t } = useTranslation()
  const { company } = useSite()
  const [state, setState] = useState(null) // { kind: 'login' | 'logout', phase: 'busy' | 'done' | 'out' }
  const timers = useRef([])

  useEffect(() => {
    const clear = () => {
      timers.current.forEach(clearTimeout)
      timers.current = []
    }
    const onStart = (e) => {
      const { kind, action } = e.detail
      const at = (ms, fn) => timers.current.push(setTimeout(fn, ms))
      clear()
      setState({ kind, phase: 'busy' })
      at(T_DONE, () => setState({ kind, phase: 'done' }))
      at(T_ACT, () => {
        try {
          action()
        } finally {
          window.scrollTo(0, 0)
        }
      })
      at(T_OUT, () => setState({ kind, phase: 'out' }))
      at(T_END, () => {
        setState(null)
        finishAuthTransition()
      })
    }
    window.addEventListener(AUTH_EVENT, onStart)
    return () => {
      window.removeEventListener(AUTH_EVENT, onStart)
      clear()
    }
  }, [])

  if (!state) return null
  const { kind, phase } = state
  const login = kind === 'login'
  const done = phase !== 'busy'

  return (
    <div className={`auth-tr ${phase === 'out' ? 'out' : ''}`} role="status" aria-live="polite">
      <div className="auth-card">
        <div className={`auth-ring ${done ? 'done' : ''}`} aria-hidden="true">
          <span className="auth-spin" />
          <span className="auth-icon">
            <Icon name={login ? 'user' : 'logout'} size={42} />
          </span>
          <svg className="auth-check" viewBox="0 0 52 52">
            <circle cx="26" cy="26" r="24" />
            <path d="M14 27l8 8 16-17" />
          </svg>
        </div>
        <h2 key={done ? 'done' : 'busy'}>
          {t(done ? (login ? 'auth.loginSuccess' : 'auth.logoutSuccess') : login ? 'auth.loggingIn' : 'auth.loggingOut')}
        </h2>
        <p className={done ? 'show' : ''}>{t(login ? 'auth.openingDashboard' : 'auth.openingLogin')}</p>
        <small className="auth-brand">{company.name}</small>
      </div>
    </div>
  )
}
