import { createContext, useContext, useState, useEffect, useRef, useCallback, useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import en from '../i18n/locales/en.json'
import hi from '../i18n/locales/hi.json'
import mr from '../i18n/locales/mr.json'
import { SERVICES, PROJECTS, TESTIMONIALS, BLOGS, VIDEOS, HERO, WORK } from '../data/content.js'
import { COMPANY } from '../config.js'

// Editable website content for the basic admin (Package 1).
// DEMO: saved in this browser's localStorage only. With a real backend, replace load() / persist()
// with API calls and the public site will show the same data to every visitor.
// Every text is { en, hi, mr }. Empty Hindi / Marathi falls back to English.

const KEY = 'yew_site_v1'
const BLANK = { en: '', hi: '', mr: '' }
const SiteContext = createContext(null)

const pick = (obj, path) => path.split('.').reduce((o, k) => (o == null ? o : o[k]), obj) ?? ''
const tri = (path) => ({ en: pick(en, path), hi: pick(hi, path), mr: pick(mr, path) })
const GRAD = { from: '#0b1f4d', to: '#1e6fff' }

export function defaults() {
  return {
    company: { name: tri('company.name'), phone: COMPANY.phoneDisplay },
    hero: HERO.map((s) => ({ ...s, kicker: tri(`hero.${s.id}.kicker`), title: tri(`hero.${s.id}.title`), text: tri(`hero.${s.id}.text`) })),
    services: SERVICES.map((s) => ({ ...s, title: tri(`services.${s.id}.title`), text: tri(`services.${s.id}.text`) })),
    projects: PROJECTS.map((p) => ({ ...p, img: '', name: tri(`projects.${p.id}.name`), type: tri(`projects.${p.id}.type`) })),
    testimonials: TESTIMONIALS.map((x) => ({
      ...x, name: tri(`testimonials.${x.id}.name`), role: tri(`testimonials.${x.id}.role`), text: tri(`testimonials.${x.id}.text`),
    })),
    blogs: BLOGS.map((b) => ({ ...b, img: '', title: tri(`blogs.${b.id}.title`), text: tri(`blogs.${b.id}.text`) })),
    videos: VIDEOS.map((v) => ({ ...v, url: '', img: '', title: tri(`videos.${v.id}.title`) })),
    work: WORK.map((w) => ({ ...w, title: tri(`work.${w.id}.title`), text: tri(`work.${w.id}.text`) })),
  }
}

export function newItem(section) {
  const id = Date.now()
  switch (section) {
    case 'services': return { id, icon: 'bolt', title: { ...BLANK }, text: { ...BLANK } }
    case 'projects': return { id, year: String(new Date().getFullYear()), ...GRAD, img: '', name: { ...BLANK }, type: { ...BLANK } }
    case 'testimonials': return { id, name: { ...BLANK }, role: { ...BLANK }, text: { ...BLANK } }
    case 'blogs': return { id, date: new Date().toISOString().slice(0, 10), read: 3, ...GRAD, img: '', title: { ...BLANK }, text: { ...BLANK } }
    case 'work': return { id, img: '', title: { ...BLANK }, text: { ...BLANK } }
    case 'videos': return { id, length: '', ...GRAD, url: '', img: '', title: { ...BLANK } }
    default: return { id }
  }
}

function load() {
  const base = defaults()
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) || 'null')
    if (!saved || typeof saved !== 'object') return base
    const out = { ...base }
    Object.keys(base).forEach((k) => {
      if (k === 'company') {
        if (saved.company && saved.company.name && typeof saved.company.phone === 'string') out.company = saved.company
      } else if (Array.isArray(saved[k])) {
        out[k] = saved[k]
      }
    })
    return out
  } catch {
    return base
  }
}

export function phoneParts(phone) {
  const digits = String(phone || '').replace(/\D/g, '')
  const full = digits.length === 10 ? `91${digits}` : digits
  return { phoneDisplay: phone, phoneTel: `+${full}`, whatsapp: full, valid: digits.length >= 10 }
}

export function SiteProvider({ children }) {
  const [site, setSite] = useState(load)
  const [saveError, setSaveError] = useState(false)
  const dirty = useRef(false)

  useEffect(() => {
    if (!dirty.current) return
    try {
      localStorage.setItem(KEY, JSON.stringify(site))
      setSaveError(false)
    } catch {
      setSaveError(true) // usually: browser storage is full (too many photos)
    }
  }, [site])

  const setSection = useCallback((key, value) => {
    dirty.current = true
    setSite((s) => ({ ...s, [key]: value }))
  }, [])

  const reset = useCallback(() => {
    dirty.current = false
    try {
      localStorage.removeItem(KEY)
    } catch {
      /* ignore */
    }
    setSaveError(false)
    setSite(defaults())
  }, [])

  const value = useMemo(() => ({ site, setSection, reset, saveError }), [site, setSection, reset, saveError])
  return <SiteContext.Provider value={value}>{children}</SiteContext.Provider>
}

// Public components and the admin editor both read content through this hook.
export function useSite() {
  const ctx = useContext(SiteContext)
  const { i18n } = useTranslation()
  const lng = i18n.language
  const tx = useCallback((obj) => (obj ? obj[lng] || obj.en || '' : ''), [lng])
  const company = useMemo(
    () => ({ name: tx(ctx.site.company.name), ...phoneParts(ctx.site.company.phone) }),
    [ctx.site.company, tx],
  )
  return { ...ctx, tx, company }
}
