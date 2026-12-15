import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import Photo from './Photo.jsx'
import { useSite } from '../context/SiteContext.jsx'
import { formatDate } from '../i18n/index.js'

export default function BlogGrid({ limit }) {
  const { t, i18n } = useTranslation()
  const { site, tx } = useSite()
  const [openId, setOpenId] = useState(null)
  const list = limit ? site.blogs.slice(0, limit) : site.blogs
  return (
    <div className="grid g3">
      {list.map((b) => (
        <article className="card blog" key={b.id}>
          <Photo from={b.from} to={b.to} src={b.img} />
          <div className="card-body">
            <small>{formatDate(b.date, i18n.language)} · {t('blogs.readTime', { min: b.read })}</small>
            <h3>{tx(b.title)}</h3>
            {openId === b.id && <p>{tx(b.text)}</p>}
            <button className="link-btn" onClick={() => setOpenId(openId === b.id ? null : b.id)}>
              {openId === b.id ? t('btn.showLess') : t('btn.readMore')}
            </button>
          </div>
        </article>
      ))}
    </div>
  )
}
