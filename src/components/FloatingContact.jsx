import { useTranslation } from 'react-i18next'
import Icon from './Icon.jsx'
import { useSite } from '../context/SiteContext.jsx'

export default function FloatingContact() {
  const { t } = useTranslation()
  const { company } = useSite()
  const wa = `https://wa.me/${company.whatsapp}?text=${encodeURIComponent(t('floating.waText'))}`
  return (
    <div className="float-contact">
      <a href={`tel:${company.phoneTel}`} className="fc call">
        <Icon name="phone" size={20} /> <span>{t('floating.call')}</span>
      </a>
      <a href={wa} target="_blank" rel="noreferrer" className="fc wa">
        <Icon name="chat" size={20} /> <span>{t('floating.whatsapp')}</span>
      </a>
    </div>
  )
}
