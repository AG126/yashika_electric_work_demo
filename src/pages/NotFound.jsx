import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

export default function NotFound() {
  const { t } = useTranslation()
  return (
    <section className="section page">
      <div className="container narrow center">
        <h1>{t('pages.notFound.title')}</h1>
        <p className="muted">{t('pages.notFound.text')}</p>
        <Link to="/" className="btn btn-primary">{t('btn.backHome')}</Link>
      </div>
    </section>
  )
}
