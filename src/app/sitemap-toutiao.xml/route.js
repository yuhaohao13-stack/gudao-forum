import { createClient } from '@supabase/supabase-js'

// 头条搜索站长平台：Sitemap 文件限制多（历史上 >1000 条的 sitemap 被判「请求异常」），
// 单独出一个 ≤300 条的精简 sitemap（首页/板块/热门帖子 + 对应 /en）。
export const revalidate = 3600

const BASE = 'https://www.gudaoforum.com'

const sb = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
  { auth: { persistSession: false, autoRefreshToken: false } }
)

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;')
const entry = (loc, lastmod, cf = 'daily', p = '0.6') =>
  `  <url>\n    <loc>${esc(loc)}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <changefreq>${cf}</changefreq>\n    <priority>${p}</priority>\n  </url>`

export async function GET() {
  const now = new Date().toISOString()
  const urls = []

  const fixed = [
    '/', '/en', '/board', '/en/board', '/schematic', '/en/schematic',
    '/crazy-repair', '/en/crazy-repair', '/c/tech', '/en/c/tech',
    '/classics', '/en/classics', '/poetry', '/en/poetry', '/idioms', '/en/idioms',
    '/proverbs', '/en/proverbs', '/wallpaper', '/en/wallpaper', '/english', '/en/english',
  ]
  for (const p of fixed) urls.push(entry(BASE + p, now, 'daily', p === '/' || p === '/en' ? '1.0' : '0.8'))

  try {
    const { data: cats } = await sb.from('categories').select('slug').limit(30)
    for (const c of cats || []) {
      urls.push(entry(`${BASE}/c/${c.slug}`, now, 'daily', '0.7'))
      urls.push(entry(`${BASE}/en/c/${c.slug}`, now, 'daily', '0.7'))
    }

    // 最近更新的 90 个帖子：中文 + 英文各一条（180 条），总计约 230 条 < 300
    const { data: threads } = await sb
      .from('threads')
      .select('id, updated_at')
      .order('updated_at', { ascending: false })
      .limit(90)
    for (const t of threads || []) {
      const lm = new Date(t.updated_at || now).toISOString()
      urls.push(entry(`${BASE}/t/${t.id}`, lm, 'weekly', '0.6'))
      urls.push(entry(`${BASE}/en/t/${t.id}`, lm, 'weekly', '0.6'))
    }
  } catch (e) {
    console.error('sitemap-toutiao error', e.message)
  }

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`
  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8', 'Cache-Control': 'public, max-age=3600' },
  })
}
