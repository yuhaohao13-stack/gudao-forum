'use client'
import Seo from '@/components/Seo'

import Link from 'next/link'
import Breadcrumb from '@/components/Breadcrumb'
import PROVERBS from '@/data/proverbs'
import PROVERBS_EN from '@/data/proverbs-en'
import { useLanguage } from '@/lib/LanguageContext'

const EN_MAP = new Map(PROVERBS_EN.map(x => [x.id, x]))

const COL1 = PROVERBS.slice(0, 40)
const COL2 = PROVERBS.slice(40, 80)

export default function ProverbsPage() {
  const { lang } = useLanguage()
  const en = lang === 'en'
  const row = (item) => {
    if (!en) return { name: item.proverb, meaning: item.meaning }
    const e = EN_MAP.get(item.id)
    return e ? { name: e.proverb, meaning: e.meaning } : { name: item.proverb, meaning: item.meaning }
  }
  const cols = [
    { items: COL1, base: 0 },
    { items: COL2, base: 40 },
  ]
  return (
    <>
      <Seo
        title={en ? 'Chinese Proverbs & Sayings — 80 Classic Proverbs Explained | Gudao Forum' : '谚语故事80篇 - 古道论坛古典文学'}
        description={en
          ? '80 traditional Chinese proverbs with their stories and meanings, explained in English: folk wisdom, life lessons and classic sayings.'
          : '古道论坛收录谚语故事80篇，民间智慧、生活哲理、传统谚语。'}
        keywords={en
          ? 'Chinese proverbs, Chinese sayings, Chinese folk sayings, Chinese wisdom, learn Chinese'
          : '谚语故事,谚语大全,民间谚语,中国谚语'}
      />
    <div className="anim-fade-in max-w-4xl mx-auto pb-4">
      <Breadcrumb crumbs={[
        { label: en ? 'Home' : '首页', href: '/' },
        { label: en ? 'Chinese Proverbs' : '谚语故事' },
      ]} className="mb-3" />

      {/* Header */}
      <div className="flex items-center gap-2 mb-3">
        <span className="text-lg">💬</span>
        <h1 className="text-base font-bold text-[#1a1a1a]">{en ? 'Chinese Proverbs' : '谚语故事'}</h1>
        <span className="text-[10px] text-[#b0a898] ml-auto">{PROVERBS.length}{en ? ' entries' : ' 条'}</span>
      </div>

      {/* 两列紧凑列表 */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4">
        {cols.map(({ items, base }) => (
          <div key={base}>
            {items.map((item, i) => {
              const r = row(item)
              return (
                <Link
                  key={item.id}
                  href={`/proverbs/${item.id}`}
                  className="flex items-baseline gap-1.5 py-[1.5px] hover:bg-[#faf8f5] rounded px-1 -mx-1 transition-colors group"
                >
                  <span className="text-[9px] text-[#c5bdb0] font-mono w-[22px] text-right shrink-0">{i + base + 1}</span>
                  <span className="text-xs text-[#1a1a1a] truncate group-hover:text-[#b45309] transition-colors">{r.name}</span>
                  <span className="text-[9px] text-[#b0a898] shrink-0 truncate ml-auto max-w-[100px]">{r.meaning}</span>
                </Link>
              )
            })}
          </div>
        ))}
      </div>
    </div>
    </>
  )
}
