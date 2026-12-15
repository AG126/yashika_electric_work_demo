import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { STATS } from '../data/content.js'

const DURATION = 1800 // ms

// "150+" -> { end: 150, suffix: '+' }
function parse(value) {
  const m = String(value).match(/^(\d+)(.*)$/)
  return m ? { end: Number(m[1]), suffix: m[2] } : { end: 0, suffix: value }
}

// Counts from 0 up to the number once, when it scrolls into view.
function CountUp({ value }) {
  const { end, suffix } = parse(value)
  const ref = useRef(null)
  const [n, setN] = useState(0)

  useEffect(() => {
    const el = ref.current
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    if (!el || reduce || !('IntersectionObserver' in window)) {
      setN(end)
      return undefined
    }
    let raf = 0
    const run = () => {
      const t0 = performance.now()
      const tick = (now) => {
        const p = Math.min((now - t0) / DURATION, 1)
        setN(Math.round(end * (1 - Math.pow(1 - p, 3)))) // ease-out
        if (p < 1) raf = requestAnimationFrame(tick)
      }
      raf = requestAnimationFrame(tick)
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          io.disconnect()
          run()
        }
      },
      { threshold: 0.4 },
    )
    io.observe(el)
    return () => {
      io.disconnect()
      cancelAnimationFrame(raf)
    }
  }, [end])

  return (
    <strong ref={ref} aria-label={value}>
      <span aria-hidden="true">{n}{suffix}</span>
    </strong>
  )
}

export default function StatsStrip() {
  const { t } = useTranslation()
  return (
    <section className="stats">
      <div className="container stats-grid">
        {STATS.map((s) => (
          <div key={s.id} className="stat">
            <CountUp value={s.value} />
            <span>{t(`stats.${s.id}`)}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
