'use client'
import { useState } from 'react'

/** 标题后的分享区：分享按钮 + 一键复制分享文案 */
export default function SharePost({ title = '', text = '', en = false }) {
  const [state, setState] = useState('')

  const getUrl = () =>
    typeof window !== 'undefined' ? window.location.origin + window.location.pathname : ''

  const flash = (s) => {
    setState(s)
    setTimeout(() => setState(''), 2000)
  }

  const onShare = async () => {
    const url = getUrl()
    try {
      if (typeof navigator !== 'undefined' && navigator.share) {
        await navigator.share({ title, text, url })
        return
      }
    } catch (e) {
      if (e && e.name === 'AbortError') return
    }
    try {
      await navigator.clipboard.writeText(text + '\n' + url)
      flash(en ? 'Link copied' : '已复制')
    } catch {}
  }

  const onCopyText = async () => {
    try {
      await navigator.clipboard.writeText(text + '\n' + getUrl())
      flash(en ? 'Text copied' : '文案已复制')
    } catch {}
  }

  const btn =
    'inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[13px] font-semibold border border-blue-200 bg-blue-50 text-blue-700 hover:bg-blue-100 transition-colors cursor-pointer'

  return (
    <div className="mt-3 mb-2">
      <p className="text-[13px] text-gray-600 leading-relaxed mb-2">{text}</p>
      <div className="flex flex-wrap items-center gap-2">
        <button type="button" onClick={onShare} className={btn}>
          🔗 {state === '已复制' || state === 'Link copied' ? state : (en ? 'Share this site' : '分享本站')}
        </button>
        <button type="button" onClick={onCopyText} className={btn + ' !bg-white !text-gray-700 !border-gray-200 hover:!bg-gray-50'}>
          📋 {state === '文案已复制' || state === 'Text copied' ? state : (en ? 'Copy share text' : '复制分享文案')}
        </button>
      </div>
    </div>
  )
}
