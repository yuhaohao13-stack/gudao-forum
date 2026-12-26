'use client'
import { useEffect } from 'react'
import { useLanguage } from '@/lib/LanguageContext'

// 英文模式下：站内链接自动补 /en 前缀
export default function LangLinkFix() {
  const { lang } = useLanguage()
  useEffect(() => {
    if (lang !== 'en') return
    const onClick = (e) => {
      const a = e.target && e.target.closest ? e.target.closest('a') : null
      if (!a) return
      if (a.target === '_blank' || a.hasAttribute('download')) return
      const href = a.getAttribute('href') || ''
      if (!href.startsWith('/')) return
      if (href.startsWith('/en') || href.startsWith('/api') || href.startsWith('/_next') || href.startsWith('/uploads')) return
      if (href.startsWith('/#')) return
      e.preventDefault()
      window.location.href = '/en' + href
    }
    document.addEventListener('click', onClick, true)
    return () => document.removeEventListener('click', onClick, true)
  }, [lang])
  return null
}
