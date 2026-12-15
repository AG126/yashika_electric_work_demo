import { useTranslation } from 'react-i18next'
import SectionHead from '../components/SectionHead.jsx'
import ServicesGrid from '../components/ServicesGrid.jsx'

export default function ServicesPage() {
  const { t } = useTranslation()
  return (
    <section className="section page">
      <div className="container">
        <SectionHead title={t('pages.services.title')} sub={t('pages.services.sub')} />
        <ServicesGrid />
      </div>
    </section>
  )
}
