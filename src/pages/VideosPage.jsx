import { useTranslation } from 'react-i18next'
import SectionHead from '../components/SectionHead.jsx'
import VideosGrid from '../components/VideosGrid.jsx'

export default function VideosPage() {
  const { t } = useTranslation()
  return (
    <section className="section page">
      <div className="container">
        <SectionHead title={t('pages.videos.title')} sub={t('pages.videos.sub')} />
        <VideosGrid />
      </div>
    </section>
  )
}
