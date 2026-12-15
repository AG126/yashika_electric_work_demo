import { useTranslation } from 'react-i18next'
import { useData } from '../context/DataContext.jsx'

export default function Manpower() {
  const { t } = useTranslation()
  const { workers, toggleWorker } = useData()
  const present = workers.filter((w) => w.present).length
  return (
    <>
      <h1 className="adm-title">{t('admin.manpower.title')}</h1>
      <p className="muted">{t('admin.manpower.help', { present, total: workers.length })}</p>
      <div className="card list">
        {workers.map((w) => (
          <button className="row worker" key={w.id} onClick={() => toggleWorker(w.id)}>
            <div>
              <strong>{w.name}</strong>
              <small>{t(`roles.${w.role}`, { defaultValue: w.role })} · {w.site}</small>
            </div>
            <span className={`pill ${w.present ? 'won' : 'lost'}`}>{t(w.present ? 'status.Present' : 'status.Absent')}</span>
          </button>
        ))}
      </div>
    </>
  )
}
