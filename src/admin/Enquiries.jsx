import { useTranslation } from 'react-i18next'
import { useData } from '../context/DataContext.jsx'
import { ENQUIRY_STATUSES } from '../data/content.js'
import { formatDate } from '../i18n/index.js'

export default function Enquiries() {
  const { t, i18n } = useTranslation()
  const { enquiries, setEnquiryStatus } = useData()
  return (
    <>
      <h1 className="adm-title">{t('admin.menu.enquiries')}</h1>
      <p className="muted">{t('admin.enquiries.help')}</p>
      <div className="card list">
        {enquiries.map((e) => (
          <div className="row wrap" key={e.id}>
            <div>
              <strong>{e.name}</strong>
              <small>{e.need}</small>
              <small>
                <a href={`tel:${e.phone}`}>{e.phone}</a> · {formatDate(e.date, i18n.language)}
              </small>
            </div>
            <select value={e.status} onChange={(ev) => setEnquiryStatus(e.id, ev.target.value)} aria-label={t('admin.enquiries.statusFor', { name: e.name })}>
              {ENQUIRY_STATUSES.map((s) => (
                <option key={s} value={s}>{t(`status.${s}`)}</option>
              ))}
            </select>
          </div>
        ))}
      </div>
    </>
  )
}
