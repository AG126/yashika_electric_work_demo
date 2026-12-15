import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import Photo from './Photo.jsx'
import Icon from './Icon.jsx'
import { useSite } from '../context/SiteContext.jsx'
import { youtubeId, ytThumb, ytEmbed } from '../lib/media.js'

// Videos with a YouTube link show a thumbnail first. The player loads only after a tap.
export default function VideosGrid() {
  const { t } = useTranslation()
  const { site, tx } = useSite()
  const [playing, setPlaying] = useState(null)
  return (
    <div className="grid g3">
      {site.videos.map((v) => {
        const id = youtubeId(v.url)
        const title = tx(v.title)
        const isPlaying = playing === v.id && id
        return (
          <article className="card video" key={v.id}>
            <div className="video-thumb">
              {isPlaying ? (
                <div className="photo video-frame">
                  <iframe
                    src={ytEmbed(id)}
                    title={title}
                    allow="accelerometer; autoplay; encrypted-media; picture-in-picture; fullscreen"
                    allowFullScreen
                  />
                </div>
              ) : (
                <>
                  <Photo from={v.from} to={v.to} src={v.img || (id ? ytThumb(id) : '')} label={title} />
                  {id ? (
                    <button type="button" className="play play-btn" onClick={() => setPlaying(v.id)} aria-label={t('videos.play', { title })}>
                      <Icon name="play" size={26} />
                    </button>
                  ) : (
                    <span className="play"><Icon name="play" size={26} /></span>
                  )}
                  {v.length && <span className="dur">{v.length}</span>}
                </>
              )}
            </div>
            <div className="card-body">
              <h3>{title}</h3>
            </div>
          </article>
        )
      })}
    </div>
  )
}
