import { useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import Photo from '../components/Photo.jsx'
import Icon from '../components/Icon.jsx'
import { useData } from '../context/DataContext.jsx'
import { compressImage } from '../lib/media.js'

const MAX_MB = 15

export default function Gallery() {
  const { t } = useTranslation()
  const { gallery, addGalleryImage, removeGalleryImage, galleryError } = useData()
  const input = useRef(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  const onFiles = async (e) => {
    const files = Array.from(e.target.files || [])
    e.target.value = ''
    if (!files.length) return
    setError('')
    setBusy(true)
    for (const file of files) {
      if (!file.type.startsWith('image/')) {
        setError(t('admin.site.photo.errType'))
        continue
      }
      if (file.size > MAX_MB * 1024 * 1024) {
        setError(t('admin.site.photo.errSize', { mb: MAX_MB }))
        continue
      }
      try {
        // Resized in the browser so big phone photos stay light.
        addGalleryImage({ title: file.name.replace(/\.[^.]+$/, ''), src: await compressImage(file) })
      } catch {
        setError(t('admin.site.photo.errLoad'))
      }
    }
    setBusy(false)
  }

  return (
    <>
      <h1 className="adm-title">{t('admin.menu.gallery')}</h1>
      <p className="muted">{t('admin.gallery.help')}</p>
      <input ref={input} type="file" accept="image/*" multiple hidden onChange={onFiles} />
      <button className="btn btn-primary" disabled={busy} onClick={() => input.current?.click()}>
        <Icon name="plus" size={18} /> {busy ? t('admin.site.photo.processing') : t('admin.gallery.upload')}
      </button>
      {error && <p className="err gap-top-s">{error}</p>}
      {galleryError && <p className="err gap-top-s">{t('admin.site.storageFull')}</p>}
      <div className="grid g3 gap-top">
        {gallery.map((g) => (
          <div className="card gal" key={g.id}>
            <Photo from={g.from} to={g.to} src={g.src} label={g.title} />
            <button className="icon-btn del" onClick={() => removeGalleryImage(g.id)} aria-label={t('admin.gallery.removeImg', { name: g.title })}>
              <Icon name="trash" size={18} />
            </button>
          </div>
        ))}
      </div>
    </>
  )
}
