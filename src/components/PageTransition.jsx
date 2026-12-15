import { useCallback, useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import Logo from './Logo.jsx'
import { TRANSITION_EVENT, isAuthTransitionActive } from './transitionBus.js'

const BOLTS = [
  'M10 0 6 30 14 30 4 70 16 70 8 100',
  'M30 0 24 28 34 28 22 64 34 64 26 100',
  'M62 0 56 34 66 34 54 72 66 72 58 100',
  'M88 0 82 26 92 26 80 66 92 66 84 100',
]

export default function PageTransition() {
  const { pathname } = useLocation()
  const [show, setShow] = useState(false)
  const lastPath = useRef(pathname)
  const timer = useRef(0)
  const startedAt = useRef(0)

  const play = useCallback(() => {
    if (isAuthTransitionActive()) return // login/logout has its own animation
    // A login/logout plays it explicitly and the route then changes too: show it only once.
    if (Date.now() - startedAt.current < 700) return
    startedAt.current = Date.now()
    clearTimeout(timer.current)
    window.scrollTo(0, 0)
    setShow(true)
    timer.current = setTimeout(() => setShow(false), 1150)
  }, [])

  useEffect(() => {
    if (lastPath.current === pathname) return
    lastPath.current = pathname
    play()
  }, [pathname, play])

  useEffect(() => {
    window.addEventListener(TRANSITION_EVENT, play)
    return () => {
      window.removeEventListener(TRANSITION_EVENT, play)
      clearTimeout(timer.current)
    }
  }, [play])

  if (!show) return null

  return (
    <div className="transition" aria-hidden="true">
      <div className="tr-flash" />
      <svg className="tr-bolts" viewBox="0 0 100 100" preserveAspectRatio="none">
        {BOLTS.map((d, i) => (
          <path key={i} d={d} style={{ animationDelay: `${i * 0.12}s` }} />
        ))}
      </svg>
      <Logo sparks className="tr-logo" />
    </div>
  )
}
