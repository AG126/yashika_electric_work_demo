import { useTranslation } from 'react-i18next'
import { useData } from '../context/DataContext.jsx'
import { money } from './format.js'

export default function Payments() {
  const { t } = useTranslation()
  const { payments } = useData()
  const total = payments.reduce((s, p) => s + p.total, 0)
  const received = payments.reduce((s, p) => s + p.received, 0)

  return (
    <>
      <h1 className="adm-title">{t('admin.menu.payments')}</h1>
      <div className="grid g3">
        <div className="card dash"><span>{t('admin.payments.billed')}</span><strong>{money(total)}</strong></div>
        <div className="card dash"><span>{t('admin.payments.received')}</span><strong>{money(received)}</strong></div>
        <div className="card dash"><span>{t('admin.payments.pending')}</span><strong>{money(total - received)}</strong></div>
      </div>
      <h2 className="adm-sub">{t('admin.payments.byClient')}</h2>
      <div className="card list">
        {payments.map((p) => {
          const due = p.total - p.received
          return (
            <div className="row wrap" key={p.id}>
              <div>
                <strong>{p.client}</strong>
                <small>{t('admin.payments.line', { total: money(p.total), received: money(p.received) })}</small>
              </div>
              <span className={`pill ${due ? 'called' : 'won'}`}>{due ? t('admin.payments.due', { amount: money(due) }) : t('admin.payments.paid')}</span>
            </div>
          )
        })}
      </div>
    </>
  )
}
