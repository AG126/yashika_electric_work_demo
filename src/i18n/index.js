import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import en from './locales/en.json'
import hi from './locales/hi.json'
import mr from './locales/mr.json'

export const LANGS = [
  { code: 'en', short: 'EN', name: 'English' },
  { code: 'hi', short: 'हिं', name: 'हिन्दी' },
  { code: 'mr', short: 'म', name: 'मराठी' },
]

const KEY = 'yew_lang'

function stored() {
  try {
    const v = localStorage.getItem(KEY)
    return LANGS.some((l) => l.code === v) ? v : 'en'
  } catch {
    return 'en'
  }
}

i18n.use(initReactI18next).init({
  resources: { en: { translation: en }, hi: { translation: hi }, mr: { translation: mr } },
  lng: stored(),
  fallbackLng: 'en',
  interpolation: { escapeValue: false }, // React already escapes output
})

function apply(lng) {
  if (typeof document === 'undefined') return
  document.documentElement.lang = lng
  document.title = i18n.t('meta.title', { lng })
  const meta = document.querySelector('meta[name="description"]')
  if (meta) meta.setAttribute('content', i18n.t('meta.description', { lng }))
  try {
    localStorage.setItem(KEY, lng)
  } catch {
    /* ignore */
  }
}
apply(i18n.language)
i18n.on('languageChanged', apply)

// Localised date, e.g. "12 Nov 2026" / "12 नोव्हें 2026" depending on language.
export function formatDate(iso, lng = i18n.language) {
  try {
    return new Date(iso).toLocaleDateString(`${lng}-IN-u-nu-latn`, { day: 'numeric', month: 'short', year: 'numeric' })
  } catch {
    return iso
  }
}

export default i18n
