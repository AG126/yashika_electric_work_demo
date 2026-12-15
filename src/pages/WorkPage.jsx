import { useTranslation } from 'react-i18next'
import SectionHead from '../components/SectionHead.jsx'
import WorkGallery from '../components/WorkGallery.jsx'

export default function WorkPage() {
  const { t } = useTranslation()
  return (
    <section className="section page">
      <div className="container">
        <SectionHead title={t('pages.work.title')} sub={t('pages.work.sub')} />
        <WorkGallery />
      </div>
    </section>
  )
}
