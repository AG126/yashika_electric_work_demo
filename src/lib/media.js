// Small helpers for the demo content editor: image resizing and YouTube links.

// Shrinks a photo in the browser so it fits in localStorage and loads fast.
// A 10 MB phone photo becomes roughly 100-250 KB.
export function compressImage(file, maxSide = 1100, quality = 0.72) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file)
    const img = new Image()
    img.onload = () => {
      URL.revokeObjectURL(url)
      const scale = Math.min(1, maxSide / Math.max(img.width, img.height))
      const w = Math.max(1, Math.round(img.width * scale))
      const h = Math.max(1, Math.round(img.height * scale))
      const canvas = document.createElement('canvas')
      canvas.width = w
      canvas.height = h
      const ctx = canvas.getContext('2d')
      ctx.fillStyle = '#fff'
      ctx.fillRect(0, 0, w, h)
      ctx.drawImage(img, 0, 0, w, h)
      try {
        resolve(canvas.toDataURL('image/jpeg', quality))
      } catch (e) {
        reject(e)
      }
    }
    img.onerror = () => {
      URL.revokeObjectURL(url)
      reject(new Error('load'))
    }
    img.src = url
  })
}

export function isHttpUrl(value) {
  try {
    const u = new URL(String(value).trim())
    return u.protocol === 'http:' || u.protocol === 'https:'
  } catch {
    return false
  }
}

// Checks that an image link really opens as a picture.
export function probeImage(url) {
  return new Promise((resolve, reject) => {
    const img = new Image()
    img.onload = () => resolve(true)
    img.onerror = () => reject(new Error('load'))
    img.src = url
  })
}

// Returns the 11-character video id for the usual YouTube link styles, or ''.
export function youtubeId(input) {
  const s = String(input || '').trim()
  if (!s) return ''
  let u
  try {
    u = new URL(/^https?:\/\//i.test(s) ? s : `https://${s}`)
  } catch {
    return ''
  }
  const host = u.hostname.replace(/^(www|m)\./, '')
  let id = ''
  if (host === 'youtu.be') {
    id = u.pathname.slice(1).split('/')[0]
  } else if (host === 'youtube.com' || host === 'youtube-nocookie.com') {
    if (u.pathname === '/watch') id = u.searchParams.get('v') || ''
    else {
      const m = u.pathname.match(/^\/(embed|shorts|live|v)\/([^/?]+)/)
      if (m) id = m[2]
    }
  }
  return /^[A-Za-z0-9_-]{11}$/.test(id) ? id : ''
}

export const ytThumb = (id) => `https://img.youtube.com/vi/${id}/hqdefault.jpg`
export const ytEmbed = (id) => `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`
