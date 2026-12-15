import { useTranslation } from 'react-i18next'
import { useData } from '../context/DataContext.jsx'
import { PROJECT_STATUSES } from '../data/content.js'
import { formatDate } from '../i18n/index.js'

export default function Projects() {
  const { t, i18n } = useTranslation()
  const { projects, setProjectStatus } = useData()
  return (
    <>
      <h1 className="adm-title">{t('admin.menu.projects')}</h1>
      <div className="card list">
        {projects.map((p) => (
          <div className="row col" key={p.id}>
            <div className="row-top wrap">
              <div>
                <strong>{p.site}</strong>
                <small>{t(`works.${p.work}`, { defaultValue: p.work })} · {formatDate(p.start, i18n.language)} → {formatDate(p.deadline, i18n.language)}</small>
              </div>
              <select value={p.status} onChange={(e) => setProjectStatus(p.id, e.target.value)} aria-label={t('admin.projects.statusFor', { name: p.site })}>
                {PROJECT_STATUSES.map((s) => (
                  <option key={s} value={s}>{t(`status.${s}`)}</option>
                ))}
              </select>
            </div>
            <div className="bar"><i style={{ width: `${p.progress}%` }} /></div>
            <small>{t('admin.projects.complete', { n: p.progress })}</small>
          </div>
        ))}
      </div>
    </>
  )
}
