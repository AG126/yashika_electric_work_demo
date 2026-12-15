import { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'

// Shows the uploaded / linked photo. If there is none (or the link is broken) it shows a gradient placeholder.
export default function Photo({ from = '#0b1f4d', to = '#1e6fff', label, src, className = '' }) {
  const { t } = useTranslation()
  const [failed, setFailed] = useState(false)
  useEffect(() => setFailed(false), [src])

  if (src && !failed) {
    return (
      <div className={`photo ${className}`}>
        <img src={src} alt={label || ''} loading="lazy" onError={() => setFailed(true)} />
      </div>
    )
  }
  return (
    <div className={`photo ${className}`} style={{ background: `linear-gradient(135deg, ${from}, ${to})` }} role="img" aria-label={label || t('photo.sample')}>
      <svg viewBox="0 0 200 120" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <path d="M0 95 60 55l35 28 45-40 60 52v25H0z" fill="#fff" opacity=".08" />
        <path d="M112 8 84 52h20l-6 30 30-44h-20z" fill="#fff" opacity=".16" />
      </svg>
      {label && <span className="photo-label">{label}</span>}
    </div>
  )
}
