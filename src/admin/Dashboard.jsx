import { useTranslation } from 'react-i18next'
import { useData } from '../context/DataContext.jsx'
import { money } from './format.js'

export default function Dashboard() {
  const { t } = useTranslation()
  const { enquiries, projects, workers, payments } = useData()
  const running = projects.filter((p) => p.status === 'Running').length
  const fresh = enquiries.filter((e) => e.status === 'New').length
  const pending = payments.reduce((s, p) => s + (p.total - p.received), 0)
  const present = workers.filter((w) => w.present).length

  const cards = [
    { label: t('admin.dashboard.running'), value: running },
    { label: t('admin.dashboard.newEnq'), value: fresh },
    { label: t('admin.dashboard.pending'), value: money(pending) },
    { label: t('admin.dashboard.present'), value: `${present}/${workers.length}` },
  ]

  return (
    <>
      <h1 className="adm-title">{t('admin.menu.dashboard')}</h1>
      <div className="grid g4">
        {cards.map((c) => (
          <div className="card dash" key={c.label}>
            <span>{c.label}</span>
            <strong>{c.value}</strong>
          </div>
        ))}
      </div>
      <h2 className="adm-sub">{t('admin.dashboard.latest')}</h2>
      <div className="card list">
        {enquiries.slice(0, 4).map((e) => (
          <div className="row" key={e.id}>
            <div>
              <strong>{e.name}</strong>
              <small>{e.need}</small>
            </div>
            <span className={`pill ${e.status.replace(/\s/g, '').toLowerCase()}`}>{t(`status.${e.status}`)}</span>
          </div>
        ))}
      </div>
      <h2 className="adm-sub">{t('admin.dashboard.progress')}</h2>
      <div className="card list">
        {projects.map((p) => (
          <div className="row col" key={p.id}>
            <div className="row-top">
              <strong>{p.site}</strong>
              <small>{p.progress}%</small>
            </div>
            <div className="bar"><i style={{ width: `${p.progress}%` }} /></div>
          </div>
        ))}
      </div>
    </>
  )
}
