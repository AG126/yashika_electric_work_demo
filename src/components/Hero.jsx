import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import Carousel from './Carousel.jsx'
import Icon from './Icon.jsx'
import { useSite } from '../context/SiteContext.jsx'

export default function Hero() {
  const { t } = useTranslation()
  const { site, tx, company } = useSite()
  return (
    <section className="hero">
      <Carousel
        items={site.hero}
        className="hero-car"
        render={(s) => (
          <div className="hero-slide" style={{ background: `linear-gradient(120deg, ${s.from}, ${s.to})` }}>
            <svg className="hero-bolt" viewBox="0 0 100 160" aria-hidden="true">
              <path d="M60 0 15 85h30L35 160 90 62H58z" />
            </svg>
            <div className="container hero-copy">
              <span className="kicker">{tx(s.kicker)}</span>
              <h1>{tx(s.title)}</h1>
              <p>{tx(s.text)}</p>
              <div className="hero-cta">
                <Link to="/quote" className="btn btn-light">{t('btn.getQuote')}</Link>
                <a href={`tel:${company.phoneTel}`} className="btn btn-ghost">
                  <Icon name="phone" size={18} /> {company.phoneDisplay}
                </a>
              </div>
            </div>
          </div>
        )}
      />
    </section>
  )
}
