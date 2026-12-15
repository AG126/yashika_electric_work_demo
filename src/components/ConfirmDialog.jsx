import { useEffect, useRef } from 'react'
import Icon from './Icon.jsx'

// Responsive confirm popup: centred card on desktop, bottom sheet on phones.
export default function ConfirmDialog({ open, icon = 'logout', title, text, confirmLabel, cancelLabel, onConfirm, onCancel }) {
  const cancelRef = useRef(null)
  const confirmRef = useRef(null)

  useEffect(() => {
    if (!open) return undefined
    const previous = document.activeElement
    const overflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    cancelRef.current?.focus()
    const onKey = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        onCancel()
      } else if (e.key === 'Tab') {
        // keep keyboard focus inside the popup
        const first = cancelRef.current
        const last = confirmRef.current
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
  }, [open, onCancel])

  if (!open) return null
  return (
    <div className="dlg-back" onMouseDown={(e) => e.target === e.currentTarget && onCancel()}>
      <div className="dlg" role="alertdialog" aria-modal="true" aria-labelledby="dlg-title" aria-describedby="dlg-text">
        <div className="dlg-ic" aria-hidden="true">
          <Icon name={icon} size={30} />
        </div>
        <h3 id="dlg-title">{title}</h3>
        <p id="dlg-text">{text}</p>
        <div className="dlg-actions">
          <button type="button" ref={cancelRef} className="btn btn-outline" onClick={onCancel}>
            {cancelLabel}
          </button>
          <button type="button" ref={confirmRef} className="btn btn-danger" onClick={onConfirm}>
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  )
}
