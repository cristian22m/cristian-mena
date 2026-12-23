import { useEffect, useSyncExternalStore } from 'react'
import { profileJson } from '../data/profile'
import { en } from './en'
import { es } from './es'

export const messages = { es, en }
export type Language = keyof typeof messages
export const languagePaths = { es: '/', en: '/en/' } as const
export const socialCovers = { es: '/og-cover.png', en: '/og-cover-en.png' }
export const locales = { es: 'es_PE', en: 'en_US' }
const storageKey = 'portfolio-language'

function readLanguage(): Language {
  if (location.pathname === '/en/' || location.pathname === '/en') return 'en'
  try {
    return localStorage.getItem(storageKey) === 'en' ? 'en' : 'es'
  } catch {
    return 'es'
  }
}

function subscribe(notify: () => void) {
  window.addEventListener('popstate', notify)
  window.addEventListener(storageKey, notify)
  return () => {
    window.removeEventListener('popstate', notify)
    window.removeEventListener(storageKey, notify)
  }
}

function setPath(language: Language) {
  const path = languagePaths[language]
  if (location.pathname !== path) history.replaceState(history.state, '', path + location.search + location.hash)
}

function selectLanguage(language: Language) {
  setPath(language)
  try {
    localStorage.setItem(storageKey, language)
  } catch {
    // The URL still preserves the language when storage is unavailable.
  }
  window.dispatchEvent(new Event(storageKey))
}

export function useLanguage(initialLanguage: Language) {
  const language = useSyncExternalStore(subscribe, readLanguage, () => initialLanguage)
  const copy = messages[language]

  useEffect(() => {
    if (language !== readLanguage()) return
    setPath(language)
    if (document.documentElement.lang === language && document.title === copy.metadata.title) return
    const { title, description } = copy.metadata
    document.documentElement.lang = language
    document.title = title
    document.querySelectorAll('meta[name="description"], meta[property="og:description"], meta[name="twitter:description"]')
      .forEach((meta) => meta.setAttribute('content', description))
    document.querySelectorAll('meta[property="og:title"], meta[name="twitter:title"]')
      .forEach((meta) => meta.setAttribute('content', title))
    document.querySelector('meta[property="og:locale"]')?.setAttribute('content', locales[language])
    document.querySelector('meta[property="og:locale:alternate"]')?.setAttribute('content', locales[language === 'es' ? 'en' : 'es'])

    const alternate = document.querySelector<HTMLLinkElement>('link[hreflang="' + language + '"]')
    const profile = document.querySelector('script[type="application/ld+json"]')
    if (profile) profile.textContent = profileJson(language, copy, alternate?.href)
    const cover = (alternate ? new URL(alternate.href).origin : '') + socialCovers[language]
    document.querySelectorAll('meta[property="og:image"], meta[name="twitter:image"]')
      .forEach((meta) => meta.setAttribute('content', cover))
    document.querySelectorAll('meta[property="og:image:alt"], meta[name="twitter:image:alt"]')
      .forEach((meta) => meta.setAttribute('content', title))
    if (alternate) {
      document.querySelector('link[rel="canonical"]')?.setAttribute('href', alternate.href)
      document.querySelector('meta[property="og:url"]')?.setAttribute('content', alternate.href)
    }
  }, [language, copy])

  return { language, copy, selectLanguage }
}
