import { useCallback, useEffect, useRef } from 'react'
import { useTranslation } from 'react-i18next'
import Icon from './Icon.jsx'
import { useSite } from '../context/SiteContext.jsx'

// Full-screen photo viewer. Esc closes, arrow keys / swipe / buttons move between photos.
export default function Lightbox({ items, index, onClose, onIndex }) {
  const { t } = useTranslation()
  const { tx } = useSite()
  const root = useRef(null)
  const closeBtn = useRef(null)
  const startX = useRef(null)
  const open = index !== null && items[index] !== undefined
  const count = items.length

  const go = useCallback((d) => onIndex((index + d + count) % count), [index, count, onIndex])

  useEffect(() => {
    if (!open) return undefined
    const previous = document.activeElement
    const overflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeBtn.current?.focus()
    const onKey = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        onClose()
      } else if (e.key === 'ArrowLeft') go(-1)
      else if (e.key === 'ArrowRight') go(1)
      else if (e.key === 'Tab') {
        const nodes = root.current?.querySelectorAll('button')
        if (!nodes?.length) return
        const first = nodes[0]
        const last = nodes[nodes.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = overflow
      previous?.focus?.()
    }
  }, [open, go, onClose])

  // Load the neighbouring photos in advance so next / previous feels instant.
  useEffect(() => {
    if (!open || count < 2) return
    ;[-1, 1].forEach((d) => {
      const src = items[(index + d + count) % count]?.img
      if (src) new Image().src = src
    })
  }, [open, index, count, items])

  if (!open) return null
  const item = items[index]
  const title = tx(item.title)
  const text = tx(item.text)

  const onTouchStart = (e) => { startX.current = e.touches[0].clientX }
  const onTouchEnd = (e) => {
    if (startX.current === null) return
    const dx = e.changedTouches[0].clientX - startX.current
    startX.current = null
    if (Math.abs(dx) > 50 && count > 1) go(dx < 0 ? 1 : -1)
  }

  return (
    <div className="lb" role="dialog" aria-modal="true" aria-label={title || t('work.gallery')} ref={root} onClick={onClose} onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
      <button type="button" className="lb-btn lb-close" ref={closeBtn} onClick={onClose} aria-label={t('work.close')}>
        <Icon name="close" size={24} />
      </button>
      {count > 1 && (
        <>
          <button type="button" className="lb-btn lb-prev" onClick={(e) => { e.stopPropagation(); go(-1) }} aria-label={t('work.prev')}>
            <Icon name="arrowL" size={26} />
          </button>
          <button type="button" className="lb-btn lb-next" onClick={(e) => { e.stopPropagation(); go(1) }} aria-label={t('work.next')}>
            <Icon name="arrowR" size={26} />
          </button>
        </>
      )}
      <figure className="lb-fig" onClick={(e) => e.stopPropagation()}>
        <img key={item.id} src={item.img} alt={title} className="lb-img" draggable="false" />
        <figcaption>
          <small>{t('work.count', { n: index + 1, total: count })}</small>
          <h3>{title}</h3>
          {text && <p>{text}</p>}
        </figcaption>
      </figure>
    </div>
  )
}
