import type { Language } from '../../i18n/useLanguage'

const options = [
  { code: 'es', label: 'Español' },
  { code: 'en', label: 'English' },
] as const

interface LanguageSwitchProps {
  language: Language
  label: string
  onChange: (language: Language) => void
}

export function LanguageSwitch({ language, label, onChange }: LanguageSwitchProps) {
  return (
    <div className="language-switch inline-flex shrink-0" role="group" aria-label={label}>
      {options.map(({ code, label: name }) => (
        <button
          key={code}
          className="min-h-11 min-w-11 cursor-pointer uppercase"
          type="button"
          lang={code}
          aria-label={code.toUpperCase() + ' · ' + name}
          aria-pressed={language === code}
          onClick={() => onChange(code)}
        >
          {code}
        </button>
      ))}
    </div>
  )
}
