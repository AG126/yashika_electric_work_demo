import { useTranslation } from 'react-i18next'
import SectionHead from '../components/SectionHead.jsx'
import ProjectsGrid from '../components/ProjectsGrid.jsx'
import Testimonials from '../components/Testimonials.jsx'

export default function ProjectsPage() {
  const { t } = useTranslation()
  return (
    <section className="section page">
      <div className="container">
        <SectionHead title={t('pages.projects.title')} sub={t('pages.projects.sub')} />
        <ProjectsGrid />
        <div className="narrow gap-top">
          <SectionHead title={t('sections.feedback')} />
          <Testimonials />
        </div>
      </div>
    </section>
  )
}
