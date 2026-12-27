import { headers, cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import geoip from 'geoip-lite'

export const SITE_BASE = 'https://www.gudaoforum.com'
export const LANG_COOKIE = 'site_lang'

// 服务端读取当前请求语言与基础路径（middleware 注入；/en 前缀已被 rewrite 掉）
export async function getSiteLang() {
  const h = await headers()
  const lang = h.get('x-site-en') === '1' ? 'en' : 'zh'
  const path = h.get('x-site-path') || '/'
  return { lang, path }
}

export function alternateUrls(path) {
  const clean = !path || path === '/' ? '' : path
  const zh = SITE_BASE + (clean || '/')
  const en = SITE_BASE + '/en' + clean
  return { zh, en, languages: { 'zh-CN': zh, en, 'x-default': zh } }
}

// 主站中英文根 metadata
export const ROOT_META = {
  zh: {
    title: '古道论坛 | 国际中文社区 · 以文会友 · 在线聊天',
    template: '%s — 古道论坛 | 国际中文社区',
    description: '古道论坛是面向全球华人的国际中文社区与在线聊天室。以文会友，以友辅仁。中文论坛推荐、海外华人社区、自由交流、畅聊生活科技文化。免费注册即刻加入，与万千华人共筑温暖的精神家园。',
    keywords: '古道论坛,国际中文社区,中文聊天室,华人论坛,中国文化,以文会友,中文社区,海外华人,中文论坛推荐,Chinese Forum,Chinese Community,中文交流平台,华人聊天室,在线聊天,聊天交友,中文社交平台,free Chinese forum,Chinese chat room,online community,gudaoforum,唐诗三百首,四大名著,成语故事,谚语故事,高清壁纸,彩票模拟器,中华传统文化,古典文学,海外华人论坛推荐,免费中文社区,全球华人社区,中文论坛注册,华人交友,中文社区论坛,best Chinese forum,global Chinese community,Chinese culture forum,海外华人聊天,中文社交媒体',
    ogTitle: '古道论坛 | 国际中文社区 · 以文会友 · 在线聊天',
    ogDesc: '以文会友，以友辅仁 —— 面向全球华人的国际中文社区与在线聊天室。论坛讨论、文化分享、自由交流，弘扬中华文化，连接你我他。',
    siteName: '古道论坛',
    locale: 'zh_CN',
  },
  en: {
    title: 'Gudao Forum | Chinese Community, Classic Literature & Repair Schematics',
    template: '%s — Gudao Forum',
    description: 'Gudao Forum is an international Chinese community with an English edition: forum threads, Chinese classics and Tang poetry, idioms and proverbs, free online tools, phone and laptop repair schematics, and repair service info from Crazy Repair in Weihai, China. No account needed to read.',
    keywords: 'Gudao Forum, Chinese community English, Chinese forum English, Chinese classics English translation, Tang poetry English, Chinese idioms, Chinese proverbs, repair schematics, phone repair schematics, laptop schematic diagrams, boardview files, Weihai repair, Crazy Repair, Weihai phone repair, Chinese culture, free Chinese forum, Chinese chat room, online community, gudaoforum',
    ogTitle: 'Gudao Forum | Chinese Community, Classic Literature & Repair Schematics',
    ogDesc: 'International Chinese community in English: forum threads, Chinese classics, Tang poetry, idioms and proverbs, free tools and phone/laptop repair schematics.',
    siteName: 'Gudao Forum',
    locale: 'en_US',
  },
}

// 主要页面英文 SEO 文案（路由 → 英文 title/description/keywords）
export const PAGE_EN = {
  '/': {
    title: 'Gudao Forum | Chinese Community, Classic Literature & Repair Schematics',
    description: ROOT_META.en.description,
    keywords: ROOT_META.en.keywords,
  },
  '/board': {
    title: 'Forum Categories — Tech, Life, Culture & Repair Help | Gudao Forum',
    description: 'Browse Gudao Forum boards: announcements, general chat, tech & repair, life, resources and fiction. Read threads for free in English or Chinese, and ask repair questions about phones, tablets and laptops.',
    keywords: 'Chinese forum boards, forum categories, tech forum, repair help forum, phone repair discussion, Chinese community forum',
  },
  '/schematic': {
    title: 'Crazy Repair Schematic Library — 138GB Offline Boardview & Schematic Pack',
    description: 'Crazy Repair schematic library: 138GB of offline phone and laptop repair data — 126 encrypted packs with boardview files, schematic PDFs, HD component photos, repair colour maps and BIOS/EC files. One machine, lifetime use, lifetime updates.',
    keywords: 'phone repair schematics, laptop schematics, boardview files, schematic PDF, BIOS EC files, phone boardview download, repair data pack, Crazy Repair schematic library',
  },
  '/crazy-repair': {
    title: 'Crazy Repair — Phone & Computer Repair in Weihai, China Since 2007',
    description: 'Crazy Repair in Weihai, China: iPhone, Samsung, Huawei, Xiaomi and MacBook repair — screen replacement, battery replacement, motherboard repair, water damage and data recovery. Free diagnosis, transparent pricing, 30-day warranty.',
    keywords: 'Crazy Repair, Weihai phone repair, Weihai computer repair, Samsung repair Weihai, iPhone repair Weihai, MacBook repair Weihai, motherboard repair, data recovery Weihai',
  },
  '/english': {
    title: 'English Learning — Junior & Senior Word Lists, Books | Gudao Forum',
    description: 'Free English learning resources: junior and senior high school vocabulary lists, graded readers and study materials, available online for free.',
    keywords: 'English vocabulary list, junior English words, senior English words, English learning, free English books',
  },
  '/poetry': {
    title: 'Tang Poetry — 300 Tang Poems with Notes | Gudao Forum',
    description: 'Read the classic anthology Three Hundred Tang Poems (唐诗三百首): full Chinese text, pinyin, notes and background for each poem, free online.',
    keywords: 'Tang poetry, 300 Tang poems, Chinese poetry, Tang dynasty poems, Chinese literature',
  },
  '/idioms': {
    title: 'Chinese Idiom Stories — Chengyu with Explanations | Gudao Forum',
    description: 'Chinese idioms (成语) with stories, meanings and usage examples. Learn the classic chengyu behind everyday Chinese expressions.',
    keywords: 'Chinese idioms, chengyu, Chinese idiom stories, Chinese phrases, learn Chinese',
  },
  '/proverbs': {
    title: 'Chinese Proverbs & Sayings with Explanations | Gudao Forum',
    description: 'Traditional Chinese proverbs and folk sayings (谚语) with explanations and background, collected and explained online.',
    keywords: 'Chinese proverbs, Chinese sayings, Chinese folk sayings, Chinese wisdom, learn Chinese',
  },
  '/classics': {
    title: 'Four Great Classical Novels of China — Free Online Reading | Gudao Forum',
    description: 'Read the Four Great Classical Novels of Chinese literature: Romance of the Three Kingdoms, Water Margin, Journey to the West and Dream of the Red Chamber — chapter by chapter, free online.',
    keywords: 'Four Great Classical Novels, Romance of the Three Kingdoms, Water Margin, Journey to the West, Dream of the Red Chamber, Chinese classic literature',
  },
  '/wallpaper': {
    title: 'HD Wallpapers — Space, Nature, City & Minimal | Gudao Forum',
    description: 'Free HD wallpapers for phone and desktop: space, mountains, ocean, flowers, city, seasons, minimal and magazine style collections.',
    keywords: 'HD wallpaper, free wallpapers, phone wallpaper, desktop wallpaper, 4K wallpaper',
  },
  '/games': {
    title: 'Free Browser Games — Play Online, No Download | Gudao Forum',
    description: 'Play free browser games online: racing, platformers, puzzle, snake, tetris, 2048, minesweeper and more. No download, works on phone and desktop.',
    keywords: 'free browser games, online games, play games online, HTML5 games, free games no download',
  },
  '/ai-tools': {
    title: 'Free Online AI & Text Tools — No Signup | Gudao Forum',
    description: 'Free online tools: text utilities, calculators, converters and AI helpers that run in the browser, free and without registration.',
    keywords: 'free online tools, AI tools, text tools, online converter, free calculator',
  },
  '/lcd': {
    title: 'LCD Panel Cross-Reference Lookup | Gudao Forum',
    description: 'Enter an LCD panel part number to find compatible replacement panels and matching laptop models. Free lookup tool for repair technicians.',
    keywords: 'LCD panel lookup, panel cross reference, laptop screen replacement, LCD part number, screen compatibility',
  },
  '/chat': {
    title: 'Online Chat Room — Talk with the Community | Gudao Forum',
    description: 'Join Gudao Forum chat rooms: public rooms and direct messages, free to use. Chat about tech, repair, life and culture.',
    keywords: 'online chat room, free chat, community chat, chat with friends',
  },
  '/members': {
    title: 'Members — Gudao Community | Gudao Forum',
    description: 'Browse Gudao Forum members: profiles, hobbies and interests of the international Chinese community.',
    keywords: 'forum members, Chinese community members, member profiles',
  },
  '/rules': {
    title: 'Community Rules | Gudao Forum',
    description: 'Gudao Forum community rules: respectful discussion, no spam, no illegal content, and how moderation works.',
    keywords: 'forum rules, community guidelines, moderation policy',
  },
  '/search': {
    title: 'Search the Forum | Gudao Forum',
    description: 'Search Gudao Forum threads: repair cases, tech discussions, life and culture posts.',
    keywords: 'search forum, find threads, forum search',
  },
  '/c/tech': {
    title: 'Phone & Laptop Repair Cases by Brand — Chip-Level Repair | Gudao Forum',
    description: 'Real phone and laptop repair cases: screen replacement, battery, motherboard, water damage, charging and no-power fixes, organised by brand and fault. Chip-level repair notes from Crazy Repair technicians.',
    keywords: 'phone repair cases, motherboard repair, chip level repair, iPhone repair, Samsung repair, Huawei repair, Xiaomi repair, laptop repair, boardview',
  },
  '/books/doctor': {
    title: 'Barefoot Doctor Manual — Online Book (780 pages) | Gudao Forum',
    description: 'Read the classic Barefoot Doctor Manual online, free: a practical rural medical handbook in 780 pages.',
    keywords: 'Barefoot Doctor Manual, rural medical handbook, Chinese medical book, online book',
  },
  '/books/militia': {
    title: 'Militia Training Manual — Online Book (626 pages) | Gudao Forum',
    description: 'Read the Militia Training Manual online, free: a 626-page practical training handbook.',
    keywords: 'Militia Training Manual, training handbook, online book',
  },
  '/english/junior': {
    title: 'Junior High English — Vocabulary & Graded Readers | Gudao Forum',
    description: 'Free junior high English study resources: vocabulary lists and graded readers, readable online.',
    keywords: 'junior high English, English vocabulary, graded readers, English learning',
  },
  '/english/junior/books': {
    title: 'Junior High English Graded Readers | Gudao Forum',
    description: 'Free graded English readers for junior high students, readable online.',
    keywords: 'English graded readers, junior high English books, free English reading',
  },
  '/english/junior/vocab': {
    title: 'Junior High English Vocabulary List | Gudao Forum',
    description: 'Junior high English vocabulary list with meanings, free to study online.',
    keywords: 'junior high English vocabulary, English word list, English study',
  },
  '/english/senior': {
    title: 'Senior High English — Vocabulary & Graded Readers | Gudao Forum',
    description: 'Free senior high English study resources: vocabulary lists and graded readers, readable online.',
    keywords: 'senior high English, English vocabulary, graded readers, English learning',
  },
  '/english/senior/books': {
    title: 'Senior High English Graded Readers | Gudao Forum',
    description: 'Free graded English readers for senior high students, readable online.',
    keywords: 'English graded readers, senior high English books, free English reading',
  },
  '/english/senior/vocab': {
    title: 'Senior High English Vocabulary List | Gudao Forum',
    description: 'Senior high English vocabulary list with meanings, free to study online.',
    keywords: 'senior high English vocabulary, English word list, English study',
  },
  '/lottery': {
    title: 'Lottery Simulator — Pick Numbers & Simulate Draws Free | Gudao Forum',
    description: 'Free lottery simulator: pick numbers and simulate draws for fun. No money, no betting.',
    keywords: 'lottery simulator, random number picker, draw simulator',
  },
  '/maps': {
    title: 'Maps — China & World Map with IP Location | Gudao Forum',
    description: 'Browse maps of China and the world, see your approximate IP location and explore provinces and countries.',
    keywords: 'world map, China map, map lookup, IP location map',
  },
  '/maps/china': {
    title: 'China Map — Browse Provinces & Cities | Gudao Forum',
    description: 'Browse the map of China: provinces, cities and regions.',
    keywords: 'China map, provinces map, China cities',
  },
  '/maps/world': {
    title: 'World Map — Browse Countries Online | Gudao Forum',
    description: 'Browse the world map: countries, regions and major cities.',
    keywords: 'world map, countries map, world map online',
  },
  '/login': {
    title: 'Log In | Gudao Forum',
    description: 'Log in to Gudao Forum to post threads, reply and follow topics.',
    keywords: 'login, Gudao Forum login',
  },
  '/register': {
    title: 'Sign Up — Free Account | Gudao Forum',
    description: 'Create a free Gudao Forum account to post, reply and chat with the community.',
    keywords: 'register, sign up, free account, Gudao Forum',
  },
  '/new-thread': {
    title: 'New Thread | Gudao Forum',
    description: 'Start a new discussion thread on Gudao Forum.',
    keywords: 'new thread, post, Gudao Forum',
  },
  '/profile': {
    title: 'Profile | Gudao Forum',
    description: 'Your Gudao Forum profile: posts, replies and settings.',
    keywords: 'profile, Gudao Forum account',
  },
  '/messages': {
    title: 'Messages | Gudao Forum',
    description: 'Private messages on Gudao Forum.',
    keywords: 'messages, private chat, Gudao Forum',
  },
  '/admin': {
    title: 'Admin | Gudao Forum',
    description: 'Gudao Forum administration.',
    keywords: 'admin, Gudao Forum',
  },
  '/auth': {
    title: 'Account | Gudao Forum',
    description: 'Gudao Forum account.',
    keywords: 'account, Gudao Forum',
  },
}

// 统一把中文 metadata 按语言本地化：英文补英文 title/description/keywords + hreflang；
// 中文原样返回，只补 hreflang/canonical。
export async function localizeMetadata(zhMeta, route, enOverride) {
  const { lang } = await getSiteLang()
  const urls = alternateUrls(route)
  const base = zhMeta || {}
  const zh = {
    ...base,
    alternates: {
      ...(base.alternates || {}),
      canonical: urls.zh,
      languages: urls.languages,
    },
  }
  if (lang !== 'en') return zh
  const en = enOverride || PAGE_EN[route] || {}
  const title = en.title || ROOT_META.en.title
  const description = en.description || ROOT_META.en.description
  const keywords = en.keywords || ROOT_META.en.keywords
  return {
    title: { absolute: title },
    description,
    keywords,
    alternates: { canonical: urls.en, languages: urls.languages },
    openGraph: {
      title,
      description,
      url: urls.en,
      siteName: 'Gudao Forum',
      type: 'website',
      locale: 'en_US',
      images: [{ url: SITE_BASE + '/icons/icon-192.png', width: 192, height: 192, alt: 'Gudao Forum' }],
    },
    twitter: { card: 'summary_large_image', title, description, images: [SITE_BASE + '/icons/icon-192.png'] },
    robots: { index: true, follow: true },
  }
}

// IP → 国家（x-forwarded-for 首段；内网/查不到 → null）
function countryFromIp(ip) {
  const clean = (ip || '').trim().replace(/^::ffff:/, '')
  if (!clean || clean === '::1' || clean.startsWith('127.') || clean.startsWith('10.') || clean.startsWith('192.168.') || clean.startsWith('172.16.')) return null
  try {
    const hit = geoip.lookup(clean)
    return hit && hit.country ? hit.country : null
  } catch { return null }
}

// 语言路由：cookie 手动选择 > IP 国家（非 CN → en）> 默认 zh
export async function resolveLangAndRedirect() {
  const h = await headers()
  const enPath = h.get('x-site-en') === '1'
  const path = h.get('x-site-path') || '/'
  const search = h.get('x-site-search') || ''
  let ck = null
  try { ck = (await cookies()).get(LANG_COOKIE)?.value } catch {}
  // 搜索引擎爬虫不做 IP 自动跳转（否则 Googlebot 的美国 IP 永远看不到中文页）
  const ua = (h.get('user-agent') || '').toLowerCase()
  const isBot = /googlebot|bingbot|yandexbot|baiduspider|duckduckbot|slurp|applebot|petalbot/.test(ua)
  const country = countryFromIp((h.get('x-forwarded-for') || '').split(',')[0] || h.get('x-real-ip') || '')
  const geoEn = !isBot && !!country && country !== 'CN'
  const want = ck === 'en' ? 'en' : ck === 'zh' ? 'zh' : (geoEn ? 'en' : 'zh')
  // /en 路径永远 200（SEO：爬虫/搜索引擎必须能直接拿到英文页，不能被 307 回中文）
  // 只有非 /en 路径才按 cookie/geo 自动跳英文
  if (!enPath && want === 'en') redirect('/en' + (path === '/' ? '' : path) + search)
  return { lang: enPath ? 'en' : 'zh', path }
}
