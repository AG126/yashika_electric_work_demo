import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useData } from '../context/DataContext.jsx'
import { useSite } from '../context/SiteContext.jsx'

const EMPTY = { name: '', phone: '', service: '', message: '' }

export default function QuoteForm() {
  const { t } = useTranslation()
  const { addEnquiry } = useData()
  const { site, tx } = useSite()
  const [form, setForm] = useState(EMPTY)
  const [sent, setSent] = useState(false)
  const [errorKey, setErrorKey] = useState('')

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  const submit = (e) => {
    e.preventDefault()
    if (!form.name.trim()) return setErrorKey('form.errName')
    if (!/^[0-9+\-\s]{10,15}$/.test(form.phone.trim())) return setErrorKey('form.errPhone')
    setErrorKey('')
    const chosen = site.services.find((s) => String(s.id) === String(form.service)) || site.services[0]
    const service = chosen ? tx(chosen.title) : ''
    addEnquiry({ name: form.name.trim(), phone: form.phone.trim(), need: `${service}${form.message ? ' - ' + form.message : ''}` })
    setSent(true)
  }

  if (sent) {
    return (
      <div className="card form-done">
        <h3>{t('form.thanks')}</h3>
        <p>{t('form.thanksText')}</p>
        <button className="btn btn-primary" onClick={() => { setSent(false); setForm(EMPTY) }}>
          {t('form.another')}
        </button>
      </div>
    )
  }

  return (
    <form className="card form" onSubmit={submit} noValidate>
      <label>
        {t('form.name')}
        <input value={form.name} onChange={set('name')} placeholder={t('form.namePh')} autoComplete="name" />
      </label>
      <label>
        {t('form.phone')}
        <input value={form.phone} onChange={set('phone')} placeholder={t('form.phonePh')} inputMode="tel" autoComplete="tel" />
      </label>
      <label>
        {t('form.service')}
        <select value={form.service} onChange={set('service')}>
          {site.services.map((s) => (
            <option key={s.id} value={s.id}>{tx(s.title)}</option>
          ))}
        </select>
      </label>
      <label>
        {t('form.details')}
        <textarea rows="4" value={form.message} onChange={set('message')} placeholder={t('form.detailsPh')} />
      </label>
      {errorKey && <p className="err">{t(errorKey)}</p>}
      <button className="btn btn-primary" type="submit">{t('btn.requestQuote')}</button>
    </form>
  )
}
