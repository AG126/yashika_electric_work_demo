import { useTranslation } from 'react-i18next'
import SectionHead from '../components/SectionHead.jsx'
import BlogGrid from '../components/BlogGrid.jsx'

export default function BlogPage() {
  const { t } = useTranslation()
  return (
    <section className="section page">
      <div className="container">
        <SectionHead title={t('pages.blog.title')} sub={t('pages.blog.sub')} />
        <BlogGrid />
      </div>
    </section>
  )
}
