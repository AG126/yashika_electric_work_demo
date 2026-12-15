import { useLayoutEffect } from 'react'
import { useLocation } from 'react-router-dom'

// Boxes fade and slide up smoothly as they scroll into view.
const SELECTOR = '.section-head, .card, .testi-car, .ad-card, .footer-grid > div'

export default function ScrollReveal() {
  const { pathname } = useLocation()

  useLayoutEffect(() => {
    if (
      typeof IntersectionObserver === 'undefined' ||
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    ) {
      return undefined
    }
    const timers = []
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          const el = entry.target
          io.unobserve(el)
          el.classList.add('in')
          // Remove helper classes afterwards so hover effects keep their own speed.
          timers.push(
            setTimeout(() => {
              el.classList.remove('reveal', 'in')
              el.style.transitionDelay = ''
            }, 1300),
          )
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' },
    )

    document.querySelectorAll(`main ${SELECTOR.split(', ').join(', main ')}, footer ${SELECTOR.split(', ').join(', footer ')}`).forEach((el) => {
      if (el.dataset.rv) return
      el.dataset.rv = '1'
      // Small stagger between neighbours in the same row/grid (max 5 steps).
      const i = Array.prototype.indexOf.call(el.parentElement?.children ?? [], el)
      el.style.transitionDelay = `${Math.min(Math.max(i, 0), 5) * 90}ms`
      el.classList.add('reveal')
      io.observe(el)
    })

    return () => {
      io.disconnect()
      timers.forEach(clearTimeout)
      document.querySelectorAll('.reveal').forEach((el) => {
        el.classList.remove('reveal', 'in')
        el.style.transitionDelay = ''
        delete el.dataset.rv
      })
    }
  }, [pathname])

  return null
}
