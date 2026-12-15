import { useTranslation } from 'react-i18next'
import Icon from './Icon.jsx'
import { useSite } from '../context/SiteContext.jsx'
import { POINTS } from '../data/content.js'

export default function AdSection() {
  const { t } = useTranslation()
  const { company } = useSite()
  return (
    <section className="section ad">
      <div className="container ad-card">
        <div>
          <span className="kicker dark">{company.name}</span>
          <h2>{t('ad.headline')}</h2>
          <p>{t('ad.services')}</p>
          <p className="ad-area">
            <Icon name="pin" size={18} /> {t('ad.area')}
          </p>
          <p><strong>{t('ad.contact')}</strong></p>
          <a className="btn btn-primary" href={`tel:${company.phoneTel}`}>
            <Icon name="phone" size={18} /> {company.phoneDisplay}
          </a>
        </div>
        <ul className="ticks">
          {POINTS.map((p) => (
            <li key={p}>
              <span className="tick"><Icon name="check" size={16} /></span> {t(`ad.points.${p}`)}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
