import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import Icon from '../components/Icon.jsx'
import { QUOTE_ITEMS } from '../data/content.js'
import { money } from './format.js'
import { useSite } from '../context/SiteContext.jsx'

const GST = 0.18

export default function Quotation() {
  const { t } = useTranslation()
  const { company } = useSite()
  const [client, setClient] = useState('')
  const [items, setItems] = useState(QUOTE_ITEMS)

  const update = (id, key, value) =>
    setItems((list) => list.map((i) => (i.id === id ? { ...i, [key]: key === 'desc' ? value : Math.max(0, Number(value) || 0) } : i)))
  const add = () => setItems((l) => [...l, { id: Date.now(), desc: '', qty: 1, rate: 0 }])
  const remove = (id) => setItems((l) => l.filter((i) => i.id !== id))

  const sub = items.reduce((s, i) => s + i.qty * i.rate, 0)
  const gst = sub * GST
  const total = sub + gst

  const message = [
    `*${t('admin.quotation.msgTitle', { company: company.name })}*`,
    client ? t('admin.quotation.clientLine', { name: client }) : '',
    ...items.map((i, n) => `${n + 1}. ${i.desc || t('admin.quotation.item')} - ${i.qty} x ${money(i.rate)} = ${money(i.qty * i.rate)}`),
    `${t('admin.quotation.subtotal')}: ${money(sub)}`,
    `${t('admin.quotation.gst')}: ${money(gst)}`,
    `*${t('admin.quotation.total')}: ${money(total)}*`,
  ].filter(Boolean).join('\n')
  const wa = `https://wa.me/?text=${encodeURIComponent(message)}`

  return (
    <>
      <h1 className="adm-title">{t('admin.menu.quotation')}</h1>
      <div className="card form">
        <label>
          {t('admin.quotation.client')}
          <input value={client} onChange={(e) => setClient(e.target.value)} placeholder={t('admin.quotation.clientPh')} />
        </label>
        {items.map((i) => (
          <div className="q-row" key={i.id}>
            <input className="q-desc" value={i.desc} onChange={(e) => update(i.id, 'desc', e.target.value)} placeholder={t('admin.quotation.desc')} aria-label={t('admin.quotation.desc')} />
            <input type="number" min="0" value={i.qty} onChange={(e) => update(i.id, 'qty', e.target.value)} aria-label={t('admin.quotation.qty')} />
            <input type="number" min="0" value={i.rate} onChange={(e) => update(i.id, 'rate', e.target.value)} aria-label={t('admin.quotation.rate')} />
            <span className="q-amt">{money(i.qty * i.rate)}</span>
            <button className="icon-btn" onClick={() => remove(i.id)} aria-label={t('admin.quotation.remove')}><Icon name="trash" size={18} /></button>
          </div>
        ))}
        <button className="btn btn-outline btn-sm" type="button" onClick={add}>
          <Icon name="plus" size={16} /> {t('admin.quotation.add')}
        </button>
        <div className="totals">
          <div><span>{t('admin.quotation.subtotal')}</span><strong>{money(sub)}</strong></div>
          <div><span>{t('admin.quotation.gst')}</span><strong>{money(gst)}</strong></div>
          <div className="grand"><span>{t('admin.quotation.total')}</span><strong>{money(total)}</strong></div>
        </div>
        <div className="btn-row">
          <a className="btn btn-primary" href={wa} target="_blank" rel="noreferrer">
            <Icon name="chat" size={18} /> {t('admin.quotation.sendWa')}
          </a>
          <button className="btn btn-outline" type="button" onClick={() => window.print()}>{t('admin.quotation.print')}</button>
        </div>
      </div>
    </>
  )
}
