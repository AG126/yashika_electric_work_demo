import { useState, useCallback } from 'react'
import { useSite } from '../context/SiteContext.jsx'
import Lightbox from './Lightbox.jsx'

// A photo that falls back to a plain block if its file or link is broken.
function Pic({ item }) {
  const [failed, setFailed] = useState(false)
  const ratio = item.w && item.h ? { aspectRatio: `${item.w} / ${item.h}` } : undefined
  if (!item.img || failed) return <span className="m-fallback" style={ratio} aria-hidden="true" />
  return <img src={item.img} alt="" loading="lazy" style={ratio} onError={() => setFailed(true)} draggable="false" />
}

// Masonry grid of work photos. Click a photo to open it large with its title and details.
export default function WorkGallery() {
  const { site, tx } = useSite()
  const [open, setOpen] = useState(null)
  const close = useCallback(() => setOpen(null), [])
  const items = site.work

  return (
    <>
      <div className="masonry">
        {items.map((w, i) => (
          <button type="button" className="m-item" key={w.id} onClick={() => setOpen(i)} aria-haspopup="dialog">
            <Pic item={w} />
            <span className="m-cap">
              <strong>{tx(w.title)}</strong>
            </span>
          </button>
        ))}
      </div>
      <Lightbox items={items} index={open} onClose={close} onIndex={setOpen} />
    </>
  )
}
