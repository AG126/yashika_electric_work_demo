import { useTranslation } from 'react-i18next'
import { LANGS } from '../i18n/index.js'

export default function LanguageSwitcher({ className = '' }) {
  const { i18n, t } = useTranslation()
  return (
    <div className={`lang-switch ${className}`} role="group" aria-label={t('lang.label')}>
      {LANGS.map((l) => (
        <button
          key={l.code}
          type="button"
          className={i18n.language === l.code ? 'on' : ''}
          aria-pressed={i18n.language === l.code}
          title={l.name}
          onClick={() => i18n.changeLanguage(l.code)}
        >
          {l.short}
        </button>
      ))}
    </div>
  )
}
