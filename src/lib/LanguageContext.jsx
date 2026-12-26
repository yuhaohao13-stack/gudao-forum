'use client'
import { createContext, useContext, useState, useCallback } from 'react'
import translations from '@/i18n/translations'

const LanguageContext = createContext()

// 语言由服务端决定（cookie > IP 国家 > zh），/en 前缀走同一套页面树。
function goToLang(next) {
  try {
    document.cookie = `site_lang=${next}; path=/; max-age=31536000; samesite=lax`
  } catch {}
  const pathname = window.location.pathname || '/'
  const search = window.location.search || ''
  const base = pathname === '/en' ? '/' : pathname.startsWith('/en/') ? pathname.slice(3) : pathname
  const target = next === 'en' ? ('/en' + (base === '/' ? '' : base)) : base
  if (window.location.pathname !== target) window.location.href = target + search
}

export function LanguageProvider({ children, initialLang = 'zh' }) {
  const [lang, setLang] = useState(initialLang === 'en' ? 'en' : 'zh')

  const toggleLang = useCallback(() => {
    const next = lang === 'zh' ? 'en' : 'zh'
    setLang(next)
    goToLang(next)
  }, [lang])

  const t = useCallback((key, fallback) => {
    return translations[lang]?.[key] ?? translations['zh']?.[key] ?? fallback ?? key
  }, [lang])

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLang, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider')
  return ctx
}
