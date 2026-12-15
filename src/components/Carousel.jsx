import { useEffect, useRef, useState, useCallback } from 'react'
import { useTranslation } from 'react-i18next'
import Icon from './Icon.jsx'

// Generic swipeable carousel. `render(item, index)` returns the slide content.
export default function Carousel({ items, render, interval = 5500, className = '', arrows = true }) {
  const { t } = useTranslation()
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const startX = useRef(null)
  const count = items.length

  const go = useCallback((i) => setIndex(((i % count) + count) % count), [count])

  useEffect(() => {
    if (paused || count < 2) return undefined
    const t = setInterval(() => setIndex((i) => (i + 1) % count), interval)
    return () => clearInterval(t)
  }, [paused, count, interval])

  const onTouchStart = (e) => {
    startX.current = e.touches[0].clientX
    setPaused(true)
  }
  const onTouchEnd = (e) => {
    if (startX.current !== null) {
      const dx = e.changedTouches[0].clientX - startX.current
      if (Math.abs(dx) > 45) go(index + (dx < 0 ? 1 : -1))
    }
    startX.current = null
    setPaused(false)
  }

  return (
    <div
      className={`carousel ${className}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      <div className="car-track" style={{ transform: `translateX(-${index * 100}%)` }}>
        {items.map((item, i) => (
          <div className="car-slide" key={item.id ?? i} aria-hidden={i !== index}>
            {render(item, i)}
          </div>
        ))}
      </div>
      {arrows && count > 1 && (
        <>
          <button className="car-arrow left" onClick={() => go(index - 1)} aria-label={t('aria.prev')}>
            <Icon name="arrowL" />
          </button>
          <button className="car-arrow right" onClick={() => go(index + 1)} aria-label={t('aria.next')}>
            <Icon name="arrowR" />
          </button>
        </>
      )}
      <div className="car-dots">
        {items.map((_, i) => (
          <button key={i} className={i === index ? 'on' : ''} onClick={() => go(i)} aria-label={t('aria.goTo', { n: i + 1 })} />
        ))}
      </div>
    </div>
  )
}
