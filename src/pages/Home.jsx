import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import Hero from '../components/Hero.jsx'
import StatsStrip from '../components/StatsStrip.jsx'
import AdSection from '../components/AdSection.jsx'
import SectionHead from '../components/SectionHead.jsx'
import ServicesGrid from '../components/ServicesGrid.jsx'
import ProjectsGrid from '../components/ProjectsGrid.jsx'
import Testimonials from '../components/Testimonials.jsx'
import VideosGrid from '../components/VideosGrid.jsx'
import BlogGrid from '../components/BlogGrid.jsx'

export default function Home() {
  const { t } = useTranslation()
  return (
    <>
      <Hero />
      <StatsStrip />
      <AdSection />
      <section className="section">
        <div className="container">
          <SectionHead title={t('sections.services')} sub={t('sections.servicesSub')} />
          <ServicesGrid />
        </div>
      </section>
      <section className="section alt">
        <div className="container">
          <SectionHead title={t('sections.recent')} sub={t('sections.recentSub')} />
          <ProjectsGrid limit={3} />
          <div className="center gap-top"><Link to="/projects" className="btn btn-outline">{t('btn.viewAll')}</Link></div>
        </div>
      </section>
      <section className="section">
        <div className="container narrow">
          <SectionHead title={t('sections.clients')} />
          <Testimonials />
        </div>
      </section>
      <section className="section alt">
        <div className="container">
          <SectionHead title={t('sections.watch')} />
          <VideosGrid />
        </div>
      </section>
      <section className="section">
        <div className="container">
          <SectionHead title={t('sections.blog')} />
          <BlogGrid />
        </div>
      </section>
      <section className="cta">
        <div className="container cta-in">
          <h2>{t('sections.ready')}</h2>
          <Link to="/quote" className="btn btn-light">{t('btn.requestQuote')}</Link>
        </div>
      </section>
    </>
  )
}
