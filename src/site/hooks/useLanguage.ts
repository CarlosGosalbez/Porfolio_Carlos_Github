import { useEffect, useState } from 'react'
import { site } from '../../config/site'
import { content, isLanguage, type Language } from '../../content'
import { fill, yearsSince } from '../../lib/format'

/** ?lang= wins (shareable links), then the saved choice, then the browser language. */
function getInitialLanguage(): Language {
  const fromUrl = new URLSearchParams(location.search).get('lang')
  if (isLanguage(fromUrl)) return fromUrl
  try {
    const saved = localStorage.getItem(site.storageKeys.language)
    if (isLanguage(saved)) return saved
  } catch {
    // Storage disabled: fall through to the browser language.
  }
  return navigator.language.toLowerCase().startsWith(site.defaultLanguage) ? site.defaultLanguage : 'en'
}

export function useLanguage() {
  const [language, setState] = useState<Language>(getInitialLanguage)
  const t = content[language]

  const setLanguage = (next: Language) => {
    try {
      localStorage.setItem(site.storageKeys.language, next)
    } catch {
      // The choice still applies to this visit.
    }
    const url = new URL(location.href)
    url.searchParams.set('lang', next)
    history.replaceState(null, '', url)
    setState(next)
  }

  useEffect(() => {
    document.documentElement.lang = language
    document.title = t.meta.title
    document.querySelector('meta[name="description"]')?.setAttribute('content', fill(t.meta.description, { years: yearsSince(site.careerStart) }))
  }, [language, t])

  return { language, setLanguage, t }
}
