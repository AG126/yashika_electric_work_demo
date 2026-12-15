import { useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import Icon from '../components/Icon.jsx'
import Photo from '../components/Photo.jsx'
import ConfirmDialog from '../components/ConfirmDialog.jsx'
import { LANGS } from '../i18n/index.js'
import { useSite, newItem, phoneParts } from '../context/SiteContext.jsx'
import { compressImage, isHttpUrl, probeImage, youtubeId, ytThumb } from '../lib/media.js'

// Basic admin (Package 1): edit website text in 3 languages, change photos, add blogs and YouTube videos.
// DEMO: everything is saved in this browser (localStorage). A real backend replaces it later.

const TABS = ['company', 'hero', 'services', 'projects', 'work', 'testimonials', 'blogs', 'videos']
const ICONS = ['bolt', 'cable', 'panel', 'pipe', 'air', 'drop', 'wrench']
const MAX_MB = 15

// kind: tri = text in 3 languages, plain = same in every language
const SECTIONS = {
  hero: { title: 'title', add: false, fields: [
    { key: 'kicker', kind: 'tri', max: 30 },
    { key: 'title', kind: 'tri', max: 60 },
    { key: 'text', kind: 'tri', max: 150, area: true },
  ] },
  services: { title: 'title', add: true, fields: [
    { key: 'icon', kind: 'icon' },
    { key: 'title', kind: 'tri', max: 30 },
    { key: 'text', kind: 'tri', max: 150, area: true },
  ] },
  projects: { title: 'name', add: true, fields: [
    { key: 'img', kind: 'image' },
    { key: 'name', kind: 'tri', max: 50 },
    { key: 'type', kind: 'tri', max: 40 },
    { key: 'year', kind: 'plain', max: 4, inputMode: 'numeric' },
  ] },
  work: { title: 'title', add: true, fields: [
    { key: 'img', kind: 'image' },
    { key: 'title', kind: 'tri', max: 60 },
    { key: 'text', kind: 'tri', max: 220, area: true },
  ] },
  testimonials: { title: 'name', add: true, fields: [
    { key: 'name', kind: 'tri', max: 30 },
    { key: 'role', kind: 'tri', max: 40 },
    { key: 'text', kind: 'tri', max: 220, area: true },
  ] },
  blogs: { title: 'title', add: true, fields: [
    { key: 'img', kind: 'image' },
    { key: 'title', kind: 'tri', max: 70 },
    { key: 'text', kind: 'tri', max: 400, area: true },
    { key: 'date', kind: 'date' },
    { key: 'read', kind: 'number' },
  ] },
  videos: { title: 'title', add: true, fields: [
    { key: 'url', kind: 'youtube' },
    { key: 'title', kind: 'tri', max: 60 },
    { key: 'length', kind: 'plain', max: 8 },
    { key: 'img', kind: 'image', optional: true },
  ] },
}

function Counter({ n, max }) {
  return <span className={`counter ${n > max ? 'over' : ''}`}>{n}/{max}</span>
}

function ImageField({ value, onChange, from, to, label }) {
  const { t } = useTranslation()
  const file = useRef(null)
  const [link, setLink] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  const pick = async (e) => {
    const f = e.target.files?.[0]
    e.target.value = ''
    if (!f) return
    if (!f.type.startsWith('image/')) return setError(t('admin.site.photo.errType'))
    if (f.size > MAX_MB * 1024 * 1024) return setError(t('admin.site.photo.errSize', { mb: MAX_MB }))
    setError('')
    setBusy(true)
    try {
      onChange(await compressImage(f))
    } catch {
      setError(t('admin.site.photo.errLoad'))
    }
    setBusy(false)
  }

  const applyLink = async () => {
    const u = link.trim()
    if (!isHttpUrl(u)) return setError(t('admin.site.photo.errUrl'))
    setError('')
    setBusy(true)
    try {
      await probeImage(u)
      onChange(u)
      setLink('')
    } catch {
      setError(t('admin.site.photo.errLoad'))
    }
    setBusy(false)
  }

  return (
    <div className="img-field">
      <Photo from={from} to={to} src={value} label={label || ''} className="adm-thumb" />
      <div className="img-actions">
        <input ref={file} type="file" accept="image/*" hidden onChange={pick} />
        <div className="btn-row">
          <button type="button" className="btn btn-sm btn-outline" disabled={busy} onClick={() => file.current?.click()}>
            <Icon name="image" size={16} /> {busy ? t('admin.site.photo.processing') : value ? t('admin.site.photo.change') : t('admin.site.photo.upload')}
          </button>
          {value && (
            <button type="button" className="btn btn-sm btn-outline" onClick={() => onChange('')}>
              <Icon name="trash" size={16} /> {t('admin.site.photo.remove')}
            </button>
          )}
        </div>
        <div className="link-row">
          <input
            type="url"
            value={link}
            onChange={(e) => setLink(e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); applyLink() } }}
            placeholder={t('admin.site.photo.linkPh')}
            aria-label={t('admin.site.photo.link')}
          />
          <button type="button" className="btn btn-sm btn-primary" disabled={busy || !link.trim()} onClick={applyLink}>
            {t('admin.site.photo.apply')}
          </button>
        </div>
        {error && <p className="err">{error}</p>}
      </div>
    </div>
  )
}

function Field({ def, item, lang, onChange }) {
  const { t } = useTranslation()
  const label = t(`admin.site.f.${def.key}`)

  if (def.kind === 'image') {
    return (
      <div className="site-field">
        <span className="f-label">{label}{def.optional ? ` (${t('admin.site.optional')})` : ''}</span>
        <ImageField value={item[def.key]} onChange={(v) => onChange(def.key, v)} from={item.from} to={item.to} />
      </div>
    )
  }

  if (def.kind === 'icon') {
    return (
      <label className="site-field">
        <span className="f-label">{label}</span>
        <select value={item.icon || 'bolt'} onChange={(e) => onChange('icon', e.target.value)}>
          {ICONS.map((i) => <option key={i} value={i}>{t(`admin.site.icons.${i}`)}</option>)}
        </select>
      </label>
    )
  }

  if (def.kind === 'tri') {
    const value = item[def.key]?.[lang] || ''
    const set = (v) => onChange(def.key, { ...item[def.key], [lang]: v })
    const ph = lang !== 'en' ? item[def.key]?.en || '' : ''
    const Tag = def.area ? 'textarea' : 'input'
    return (
      <label className="site-field">
        <span className="f-label">{label} <Counter n={value.length} max={def.max} /></span>
        <Tag value={value} onChange={(e) => set(e.target.value)} maxLength={def.max} rows={def.area ? 3 : undefined} placeholder={ph} />
      </label>
    )
  }

  if (def.kind === 'youtube') {
    const id = youtubeId(item.url)
    const has = String(item.url || '').trim() !== ''
    return (
      <div className="site-field">
        <label>
          <span className="f-label">{label}</span>
          <input type="url" value={item.url || ''} onChange={(e) => onChange('url', e.target.value)} placeholder="https://www.youtube.com/watch?v=..." />
        </label>
        {has && id && (
          <div className="yt-ok">
            <img src={ytThumb(id)} alt="" loading="lazy" />
            <span><Icon name="check" size={16} /> {t('admin.site.video.valid')}</span>
          </div>
        )}
        {has && !id && <p className="err">{t('admin.site.video.invalid')}</p>}
        {!has && <small className="muted">{t('admin.site.video.help')}</small>}
      </div>
    )
  }

  if (def.kind === 'date') {
    return (
      <label className="site-field short">
        <span className="f-label">{label}</span>
        <input type="date" value={item.date || ''} onChange={(e) => onChange('date', e.target.value)} />
      </label>
    )
  }

  if (def.kind === 'number') {
    return (
      <label className="site-field short">
        <span className="f-label">{label}</span>
        <input type="number" min="1" max="60" value={item[def.key]} onChange={(e) => onChange(def.key, Math.min(60, Math.max(1, Number(e.target.value) || 1)))} />
      </label>
    )
  }

  // plain text
  const value = String(item[def.key] ?? '')
  return (
    <label className="site-field short">
      <span className="f-label">{label} <Counter n={value.length} max={def.max} /></span>
      <input value={value} maxLength={def.max} inputMode={def.inputMode} onChange={(e) => onChange(def.key, e.target.value)} />
    </label>
  )
}

export default function SiteEditor() {
  const { t } = useTranslation()
  const { site, setSection, reset, saveError } = useSite()
  const [tab, setTab] = useState('company')
  const [lang, setLang] = useState('en')
  const [toDelete, setToDelete] = useState(null)
  const [askReset, setAskReset] = useState(false)
  const [resetDone, setResetDone] = useState(false)

  const cfg = SECTIONS[tab]
  const list = cfg ? site[tab] : []

  const patch = (id, key, value) => setSection(tab, list.map((it) => (it.id === id ? { ...it, [key]: value } : it)))
  const add = () => setSection(tab, [newItem(tab), ...list])
  const del = () => {
    setSection(tab, list.filter((it) => it.id !== toDelete))
    setToDelete(null)
  }

  const itemTitle = (it) => {
    const v = it[cfg.title]
    return (v && (v[lang] || v.en)) || t('admin.site.untitled')
  }

  const company = site.company
  const phone = phoneParts(company.phone)

  return (
    <>
      <h1 className="adm-title">{t('admin.menu.site')}</h1>
      <p className="muted">{t('admin.site.help')}</p>
      <p className="note">{t('admin.site.demoNote')}</p>
      {saveError && <p className="err banner">{t('admin.site.storageFull')}</p>}
      {resetDone && <p className="ok-msg">{t('admin.site.resetDone')}</p>}

      <div className="site-bar">
        <div className="chips scroll" role="tablist" aria-label={t('admin.menu.site')}>
          {TABS.map((k) => (
            <button key={k} role="tab" aria-selected={tab === k} className={`chip ${tab === k ? 'on' : ''}`} onClick={() => setTab(k)}>
              {t(`admin.site.tabs.${k}`)}
            </button>
          ))}
        </div>
        <div className="lang-pick">
          <span className="f-label">{t('admin.site.editLang')}</span>
          <div className="chips">
            {LANGS.map((l) => (
              <button key={l.code} className={`chip ${lang === l.code ? 'on' : ''}`} onClick={() => setLang(l.code)} aria-pressed={lang === l.code} title={l.name}>
                {l.short}
              </button>
            ))}
          </div>
        </div>
        {lang !== 'en' && <small className="muted">{t('admin.site.langHint')}</small>}
      </div>

      {tab === 'company' && (
        <div className="card site-item">
          <label className="site-field">
            <span className="f-label">{t('admin.site.f.companyName')} <Counter n={(company.name[lang] || '').length} max={40} /></span>
            <input
              value={company.name[lang] || ''}
              maxLength={40}
              placeholder={lang !== 'en' ? company.name.en : ''}
              onChange={(e) => setSection('company', { ...company, name: { ...company.name, [lang]: e.target.value } })}
            />
          </label>
          <label className="site-field short">
            <span className="f-label">{t('admin.site.f.phone')}</span>
            <input value={company.phone} maxLength={20} inputMode="tel" onChange={(e) => setSection('company', { ...company, phone: e.target.value })} />
            {!phone.valid && <span className="err">{t('admin.site.phoneErr')}</span>}
          </label>
          <small className="muted">{t('admin.site.phoneHint')}</small>
        </div>
      )}

      {cfg && (
        <>
          {cfg.add && (
            <button className="btn btn-primary gap-top-s" onClick={add}>
              <Icon name="plus" size={18} /> {t('admin.site.add')}
            </button>
          )}
          {!list.length && <p className="muted gap-top-s">{t('admin.site.empty')}</p>}
          <div className="site-list">
            {list.map((it) => (
              <div className="card site-item" key={it.id}>
                <div className="site-item-head">
                  <strong>{itemTitle(it)}</strong>
                  {cfg.add && (
                    <button className="icon-btn" onClick={() => setToDelete(it.id)} aria-label={t('admin.site.delete')}>
                      <Icon name="trash" size={18} />
                    </button>
                  )}
                </div>
                {cfg.fields.map((def) => (
                  <Field key={def.key} def={def} item={it} lang={lang} onChange={(k, v) => patch(it.id, k, v)} />
                ))}
              </div>
            ))}
          </div>
        </>
      )}

      <div className="site-foot">
        <a className="btn btn-outline btn-sm" href="/" target="_blank" rel="noreferrer">{t('admin.viewSite')}</a>
        <button className="btn btn-outline btn-sm" onClick={() => { setResetDone(false); setAskReset(true) }}>{t('admin.site.reset')}</button>
      </div>

      <ConfirmDialog
        open={toDelete !== null}
        icon="trash"
        title={t('admin.site.deleteTitle')}
        text={t('admin.site.deleteText')}
        confirmLabel={t('admin.site.deleteYes')}
        cancelLabel={t('auth.cancel')}
        onConfirm={del}
        onCancel={() => setToDelete(null)}
      />
      <ConfirmDialog
        open={askReset}
        icon="trash"
        title={t('admin.site.resetTitle')}
        text={t('admin.site.resetText')}
        confirmLabel={t('admin.site.resetYes')}
        cancelLabel={t('auth.cancel')}
        onConfirm={() => { reset(); setAskReset(false); setResetDone(true) }}
        onCancel={() => setAskReset(false)}
      />
    </>
  )
}
