'use client'
import Seo from '@/components/Seo'

import Link from 'next/link'
import Breadcrumb from '@/components/Breadcrumb'
import IDIOMS from '@/data/idioms'
import IDIOMS_EN from '@/data/idioms-en'
import { useLanguage } from '@/lib/LanguageContext'

const EN_MAP = new Map(IDIOMS_EN.map(x => [x.id, x]))

// 分三列，每列100个
const COL1 = IDIOMS.slice(0, 100)
const COL2 = IDIOMS.slice(100, 200)
const COL3 = IDIOMS.slice(200, 300)

export default function IdiomsPage() {
  const { lang } = useLanguage()
  const en = lang === 'en'
  const row = (item) => {
    if (!en) return { name: item.idiom, meaning: item.meaning }
    const e = EN_MAP.get(item.id)
    return e ? { name: e.idiom, meaning: e.meaning } : { name: item.idiom, meaning: item.meaning }
  }
  const cols = [
    { items: COL1, base: 0 },
    { items: COL2, base: 100 },
    { items: COL3, base: 200 },
  ]
  return (
    <>
      <Seo
        title={en ? 'Chinese Idiom Stories — Chengyu with Explanations | Gudao Forum' : '成语故事大全300篇 - 古道论坛古典文学'}
        description={en
          ? 'Chinese idioms (chengyu) with their stories and meanings: 300 classic four-character idioms explained in English, free to read.'
          : '古道论坛收录成语故事300篇，每个成语包含典故、释义、用法、出处，学习中华传统文化。'}
        keywords={en
          ? 'Chinese idioms, chengyu, Chinese idiom stories, Chinese phrases, learn Chinese'
          : '成语故事,成语大全,成语典故,成语释义,中华成语'}
      />
    <div className="anim-fade-in max-w-4xl mx-auto pb-4">
      <Breadcrumb crumbs={[
        { label: en ? 'Home' : '首页', href: '/' },
        { label: en ? 'Chinese Idioms' : '成语故事' },
      ]} className="mb-3" />

      {/* Header */}
      <div className="flex items-center gap-2 mb-3">
        <span className="text-lg">📖</span>
        <h1 className="text-base font-bold text-[#1a1a1a]">{en ? 'Chinese Idiom Stories' : '成语故事'}</h1>
        <span className="text-[10px] text-[#b0a898] ml-auto">{IDIOMS.length}{en ? ' entries' : ' 条'}</span>
      </div>

      {/* 三列紧凑列表 */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-x-4">
        {cols.map(({ items, base }) => (
          <div key={base}>
            {items.map((item, i) => {
              const r = row(item)
              return (
                <Link
                  key={item.id}
                  href={`/idioms/${item.id}`}
                  className="flex items-baseline gap-1.5 py-[1.5px] hover:bg-[#faf8f5] rounded px-1 -mx-1 transition-colors group"
                >
                  <span className="text-[9px] text-[#c5bdb0] font-mono w-[22px] text-right shrink-0">{i + base + 1}</span>
                  <span className="text-xs text-[#1a1a1a] truncate group-hover:text-[#b45309] transition-colors">{r.name}</span>
                  <span className="text-[9px] text-[#b0a898] truncate">— {r.meaning}</span>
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
