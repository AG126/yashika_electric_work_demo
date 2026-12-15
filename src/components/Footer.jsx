import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import Icon from './Icon.jsx'
import { useSite } from '../context/SiteContext.jsx'

export default function Footer() {
  const { t } = useTranslation()
  const { site, tx, company } = useSite()
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <h3>{company.name}</h3>
          <p>{t('ad.headline')} {t('ad.contact')}</p>
          <p className="foot-line">
            <Icon name="pin" size={18} /> {t('ad.area')}
          </p>
          <p className="foot-line">
            <Icon name="phone" size={18} /> <a href={`tel:${company.phoneTel}`}>{company.phoneDisplay}</a>
          </p>
        </div>
        <div>
          <h4>{t('footer.services')}</h4>
          <ul>
            {site.services.map((s) => (
              <li key={s.id}>
                <Link to="/services">{tx(s.title)}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4>{t('footer.quickLinks')}</h4>
          <ul>
            <li><Link to="/projects">{t('nav.projects')}</Link></li>
            <li><Link to="/work">{t('nav.work')}</Link></li>
            <li><Link to="/videos">{t('nav.videos')}</Link></li>
            <li><Link to="/blog">{t('nav.blog')}</Link></li>
            <li><Link to="/quote">{t('btn.requestQuote')}</Link></li>
            <li><Link to="/admin/login">{t('nav.admin')}</Link></li>
          </ul>
        </div>
      </div>
      <div className="container copy">© {new Date().getFullYear()} {company.name}. {t('footer.rights')}</div>
    </footer>
  )
}
