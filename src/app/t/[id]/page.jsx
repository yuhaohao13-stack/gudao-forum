import { cache } from 'react'
import { headers } from 'next/headers'
import { notFound } from 'next/navigation'
import { createClient as createSupabaseClient } from '@supabase/supabase-js'
import { createClient as createServerClient } from '@/lib/supabase/server'
import ThreadDetail from './_detail'

// 帖子页正文服务端直出（SEO：爬虫直接可见完整 HTML，不再客户端渲染空壳）
// - 维修案例(tech)：非钻石会员 → 公开 ~150 字摘录 + 升级引导（全文绝不进 HTML）
// - 其他板块：全文公开服务端直出
// - 钻石会员 / 公开板块：完整正文 + 全部回复服务端直出，客户端只做交互（回复/点赞/收藏/浏览量）

// 2026-12-09：改 ISR（60s）。原来 force-dynamic 导致每个爬虫请求都跑函数，
// 30 天 11.4 万次调用、22 GB·h，大部分是搜索引擎重复抓 1,529 个帖子页。
export const dynamic = 'force-dynamic'

const PREVIEW_LEN = 150

function supabaseService() {
  return createSupabaseClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.SUPABASE_SERVICE_ROLE_KEY,
    { auth: { persistSession: false, autoRefreshToken: false } }
  )
}

// react cache：同一请求内 metadata 与页面共用一次查询
const getThread = cache(async (id) => {
  if (!id || !process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.SUPABASE_SERVICE_ROLE_KEY) return null
  try {
    const { data } = await supabaseService()
      .from('threads')
      .select('id, title, title_en, brand, fault, content, content_en, images, view_count, reply_count, created_at, categories(name, slug), profiles(username, display_name, role)')
      .eq('id', id)
      .maybeSingle()
    return data
  } catch (e) {
    console.error('getThread error', e)
    return null
  }
})


async function isEnRequest() {
  try {
    const h = await headers()
    return h.get('x-site-en') === '1'
  } catch { return false }
}

// 摘录清洗：去链接/分隔线/多余空白（与 meta description 同一套处理）
function cleanText(text) {
  return (text || '').replace(/https?:\/\/\S+/g, '').replace(/━+/g, ' ').replace(/\s+/g, ' ').trim()
}

function makePreview(content) {
  const clean = cleanText(content)
  if (!clean) return ''
  if (clean.length <= PREVIEW_LEN) return clean
  return clean.slice(0, PREVIEW_LEN).trimEnd() + '…'
}

// 统一用新加坡时间格式化，避免服务端/客户端时区不一致导致 hydration 错位
function fmtDate(iso) {
  if (!iso) return ''
  try {
    return new Intl.DateTimeFormat('zh-CN', {
      timeZone: 'Asia/Singapore', year: 'numeric', month: '2-digit', day: '2-digit',
      hour: '2-digit', minute: '2-digit', hour12: false,
    }).format(new Date(iso))
  } catch {
    return new Date(iso).toISOString().slice(0, 16).replace('T', ' ')
  }
}

export async function generateMetadata({ params }) {
  const { id } = await params
  if (!id) {
    return { title: '古道论坛' }
  }
  const thread = await getThread(id)
  const isEn = await isEnRequest()
  if (!thread || !thread.title) {
    return { title: { absolute: isEn ? 'Thread - Gudao Forum' : '帖子 - 古道论坛' } }
  }
  if (isEn && thread.title_en) {
    const tEn = String(thread.title_en).replace(/^📱\s*|^📺\s*|^🔧\s*/g, '').trim()
    const dEn = cleanText(thread.content_en || '').slice(0, 140)
    return {
      title: { absolute: tEn.slice(0, 60) },
      description: dEn ? dEn + ' | Gudao Forum' : 'Gudao Forum thread.',
      alternates: {
        canonical: 'https://www.gudaoforum.com/en/t/' + id,
        languages: {
          'zh-CN': 'https://www.gudaoforum.com/t/' + id,
          en: 'https://www.gudaoforum.com/en/t/' + id,
          'x-default': 'https://www.gudaoforum.com/t/' + id,
        },
      },
      openGraph: { title: tEn.slice(0, 60), description: dEn, type: 'article', url: 'https://www.gudaoforum.com/en/t/' + id },
    }
  }

  // 标题：帖子标题（截断过长）+ 品牌/故障词
  const cleanTitle = thread.title.replace(/^📱\s*|^📺\s*|^🔧\s*/g, '').trim()
  const brandFault = [thread.brand, thread.fault].filter(Boolean).join(' ')
  const title = `${cleanTitle.slice(0, 50)}${cleanTitle.length > 50 ? '…' : ''}${brandFault ? ` - ${brandFault}` : ''}`
  // 描述：正文前 140 字（去链接），仅做摘要
  const desc = cleanText(thread.content).slice(0, 140)
  const description = desc ? `${desc}${desc.length >= 140 ? '…' : ''} | 古道论坛华人社区` : '古道论坛华人社区帖子。以文会友，以友辅仁，免费注册即刻加入。'
  const canonical = `https://www.gudaoforum.com/t/${id}`
  const canonicalEn = `https://www.gudaoforum.com/en/t/${id}`
  const languages = { 'zh-CN': canonical, en: canonicalEn, 'x-default': canonical }

  // SEO：每帖自己的关键词（中文 + 英文，与维修站同一套规则）
  const TAG_EN = {
    'iPhone': 'iPhone', 'iPad': 'iPad', 'MacBook': 'MacBook', '三星': 'Samsung', '华为': 'Huawei',
    '小米': 'Xiaomi', 'OPPO': 'OPPO', 'vivo': 'vivo', '一加': 'OnePlus', '荣耀': 'Honor',
    '摩托罗拉': 'Motorola', '华硕': 'ASUS', '联想': 'Lenovo', '戴尔': 'Dell', '惠普': 'HP',
    '游戏机': 'game console', '相机': 'camera', '手表': 'smartwatch', '耳机': 'headphones',
    'Kobo电子书': 'Kobo eReader', 'Sharp': 'Sharp', '电脑/笔记本': 'laptop', '手机通用': 'phone', '其他': 'device',
  }
  const FAULT_EN = [
    [/换屏|屏幕更换|换屏幕|屏碎/, 'screen replacement'],
    [/换电池|电池更换|电池不耐用/, 'battery replacement'],
    [/不开机|无法开机|开不了机/, "no power won't boot"],
    [/反复重启|重启循环|自动重启/, 'restart loop fix'],
    [/进水|进液/, 'water damage repair'],
    [/主板|芯片级|飞线|短接/, 'motherboard repair board level'],
    [/触摸|断触|触控/, 'touch not working'],
    [/不充电|充电口|尾插/, 'charging port repair'],
    [/摄像头|相机/, 'camera repair'],
    [/无服务|没信号|无信号/, 'no service fix'],
    [/清灰|析热|磰脂/, 'cleaning thermal paste'],
    [/扩容|升级内存|加装/, 'storage upgrade'],
    [/面容|指纹/, 'face id fingerprint repair'],
    [/数据恢复|保资料/, 'data recovery'],
    [/烧毁|烧糊|短路/, 'burnt board short circuit'],
    [/花屏|黑屏|白屏|线条/, 'display issue fix'],
  ]

  const body = (thread.content || '').slice(0, 400)
  const cnWords = cleanTitle
    .replace(/[｜|·【】\[\]（）()，。,.!！?？:：、#\-—_/]/g, ' ')
    .split(/\s+/)
    .map(w => w.trim())
    .filter(w => w.length >= 2)
    .slice(0, 8)
  const cn = [...cnWords]
  if (thread.brand) cn.push(thread.brand, `${thread.brand}维修`)
  if (thread.fault) cn.push(thread.fault)
  cn.push('维修案例', '手机维修', '电脑维修', '维修教程', '古道论坛')

  const tagEn = TAG_EN[thread.brand]
  const latin = (cleanTitle.match(/[A-Za-z][A-Za-z0-9 .+\-]{1,20}/g) || []).map(s => s.trim()).filter(s => s.length >= 2)
  const model = latin.slice(0, 2).join(' ').trim()
  const en = []
  if (tagEn) en.push(tagEn, `${tagEn} repair`)
  if (model) en.push(`${model} repair`, `${model} fix`)
  for (const [re, word] of FAULT_EN) {
    if (re.test(cleanTitle) || re.test(body)) en.push(word)
  }
  en.push('phone repair Singapore', 'board level repair', 'repair case')

  const keywords = [...new Set([...cn, ...en])].slice(0, 26).join(',')

  return {
    title: { absolute: title },
    description,
    keywords,
    alternates: { canonical: isEn ? canonicalEn : canonical, languages },
    openGraph: {
      title,
      description,
      type: 'article',
      url: isEn ? canonicalEn : canonical,
    },
  }
}

export default async function Page({ params }) {
  const { id } = await params
  const thread = await getThread(id)
  if (!thread || !thread.title) notFound()

  const isTech = thread.categories?.slug === 'tech'
  const isEn = await isEnRequest()
  const fullContent = (isEn && thread.content_en) ? thread.content_en : (thread.content || '')
  let view = 'full'
  let lockReason = null

  // 2026-09-14 SEO 修复：维修案例(tech)板块改为**对所有人（含未登录/爬虫）公开全文**。
  // 原因：此前 tech 帖对非钻石会员只输出 150 字摘录，正文根本不进 HTML
  // → 1356 篇帖子被引擎视为薄内容，Google/百度/头条几乎不收录。
  // 如需恢复只读摘录：把下面 TECH_PUBLIC 改为 false。
  const TECH_PUBLIC = true
  if (isTech && !TECH_PUBLIC) {
    view = 'locked'
    lockReason = 'login'
    try {
      const supabase = await createServerClient()
      const { data: { user } } = await supabase.auth.getUser()
      if (user) {
        const { data: prof } = await supabaseService()
          .from('profiles').select('membership_level').eq('id', user.id).maybeSingle()
        if (prof?.membership_level === 'diamond') {
          view = 'full'
        } else {
          lockReason = 'diamond_only'
        }
      }
    } catch (e) {
      console.error('thread viewer check error', e)
    }
  }

  // 传给客户端的帖子元信息（绝不包含 content 列 → 锁定视图不会把全文带到客户端）
  const meta = {
    id: thread.id,
    title: (isEn && thread.title_en) ? thread.title_en : thread.title,
    brand: thread.brand,
    fault: thread.fault,
    images: thread.images,
    view_count: thread.view_count || 0,
    reply_count: thread.reply_count || 0,
    createdAtText: fmtDate(thread.created_at),
    categories: thread.categories || { name: '', slug: '' },
    author: thread.profiles
      ? {
          id: thread.author_id,
          username: thread.profiles.username,
          display_name: thread.profiles.display_name,
          role: thread.profiles.role,
        }
      : { id: thread.author_id, username: null, display_name: null, role: null },
  }

  let content = null
  let replies = []
  let likeCount = 0

  if (view === 'full') {
    content = fullContent
    const [rRes, lRes] = await Promise.all([
      supabaseService()
        .from('replies')
        .select('id, author_id, content, content_en, is_deleted, created_at, profiles(username, display_name)')
        .eq('thread_id', id)
        .order('created_at'),
      supabaseService()
        .from('thread_likes')
        .select('id', { count: 'exact', head: true })
        .eq('thread_id', id),
    ])
    replies = (rRes.data || []).map((r) => ({
      id: r.id,
      author_id: r.author_id,
      content: (isEn && r.content_en) ? r.content_en : r.content,
      is_deleted: r.is_deleted,
      createdAtText: fmtDate(r.created_at),
      author: r.profiles
        ? { username: r.profiles.username, display_name: r.profiles.display_name }
        : null,
    }))
    likeCount = lRes.count || 0
  } else {
    // 锁定视图：公开摘录（与 meta description 同源），全文留在服务端
    content = makePreview(fullContent)
  }

  return <ThreadDetail initial={{ thread: meta, content, replies, likeCount, view, lockReason }} />
}
