import { useTranslation } from 'react-i18next'
import SectionHead from '../components/SectionHead.jsx'
import QuoteForm from '../components/QuoteForm.jsx'
import Icon from '../components/Icon.jsx'
import { useSite } from '../context/SiteContext.jsx'

export default function QuotePage() {
  const { t } = useTranslation()
  const { company } = useSite()
  return (
    <section className="section page">
      <div className="container narrow">
        <SectionHead title={t('pages.quote.title')} sub={t('pages.quote.sub')} />
        <QuoteForm />
        <p className="center muted gap-top">
          {t('pages.quote.talk')} <a href={`tel:${company.phoneTel}`}><Icon name="phone" size={16} /> {company.phoneDisplay}</a>
        </p>
      </div>
    </section>
  )
}
