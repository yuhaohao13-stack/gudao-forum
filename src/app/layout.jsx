import './globals.css'
import 'leaflet/dist/leaflet.css'
import { AuthProvider } from '@/components/AuthProvider'
import { LanguageProvider } from '@/lib/LanguageContext'
import LangLinkFix from '@/components/LangLinkFix'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import DonateOverlay from '@/components/DonateOverlay'
import ErrorBoundary from '@/components/ErrorBoundary'
import FloatingButtons from '@/components/FloatingButtons'
import { ROOT_META, SITE_BASE, alternateUrls, resolveLangAndRedirect, getSiteLang } from '@/lib/i18n-meta'

// 按语言输出中/英 metadata + canonical + hreflang（子路由有自己的 metadata 会覆盖）
export async function generateMetadata() {
  const { lang } = await getSiteLang()
  const en = lang === 'en'
  const M = ROOT_META[lang]
  const urls = alternateUrls('/')
  return {
    metadataBase: new URL(SITE_BASE),
    title: { default: M.title, template: M.template },
    description: M.description,
    manifest: '/manifest.json',
    appleWebApp: { capable: true, statusBarStyle: 'default', title: en ? 'Gudao Forum' : '古道论坛' },
    keywords: M.keywords.split(','),
    openGraph: {
      title: M.ogTitle,
      description: M.ogDesc,
      url: urls.en + '/',
      siteName: M.siteName,
      type: 'website',
      locale: M.locale,
      images: [{ url: SITE_BASE + '/icons/icon-192.png', width: 192, height: 192, alt: en ? 'Gudao Forum' : '古道论坛' }],
    },
    twitter: {
      card: 'summary_large_image',
      title: M.ogTitle,
      description: M.ogDesc,
      images: [SITE_BASE + '/icons/icon-192.png'],
    },
    robots: { index: true, follow: true },
    verification: { google: '-S_PJiPjqohBHyP8xATwcVEFDTFTHRba1e4i16Cmk-E' },
    alternates: { canonical: en ? urls.en : urls.zh, languages: urls.languages },
  }
}

export const viewport = 'width=device-width, initial-scale=1, maximum-scale=1'

export default async function RootLayout({ children }) {
  // 语言路由：cookie 手动选择 > IP 国家（非 CN → /en）> zh；带 hreflang 需要的 path
  const { lang } = await resolveLangAndRedirect()
  const en = lang === 'en'
  const M = ROOT_META[lang]

  const websiteJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: en ? 'Gudao Forum' : '古道论坛',
    alternateName: en ? ['Gudao Forum', '古道论坛'] : ['Gudao Forum', 'Gudao Community'],
    url: SITE_BASE,
    description: M.description,
    inLanguage: en ? 'en' : 'zh-CN',
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: SITE_BASE + '/search?q={search_term_string}',
      },
      'query-input': 'required name=search_term_string',
    },
  }

  const organizationJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: en ? 'Gudao Forum' : '古道论坛',
    url: SITE_BASE,
    description: en
      ? 'International Chinese community with an English edition: forum discussion, classic literature, free tools and repair schematics.'
      : '面向全球华人的国际中文社区。论坛讨论、在线聊天、文化交流。',
    foundingDate: '2026',
    areaServed: { '@type': 'Continent', name: 'Asia' },
    inLanguage: en ? 'en' : 'zh-CN',
    isAccessibleForFree: true,
    hasPart: [
      {
        '@type': 'WebApplication',
        name: en ? 'Gudao Forum Chat' : '古道论坛聊天室',
        applicationCategory: 'CommunicationApplication',
        operatingSystem: 'All',
      },
    ],
  }

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: en ? 'Gudao Forum' : '古道论坛', item: SITE_BASE },
      { '@type': 'ListItem', position: 2, name: en ? 'Chat' : '聊天室', item: SITE_BASE + '/chat' },
      { '@type': 'ListItem', position: 3, name: en ? 'Forum' : '论坛板块', item: SITE_BASE + '/c' },
    ],
  }

  return (
    <html lang={en ? 'en' : 'zh-CN'}>
      <head>
        <link rel="manifest" href="/manifest.json" />
        <link rel="icon" type="image/png" sizes="192x192" href="/icons/icon-192.png" />
        <link rel="apple-touch-icon" sizes="192x192" href="/icons/icon-192.png" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="theme-color" content="#fafaf9" />
        <link rel="sitemap" type="application/xml" title="Sitemap" href="/sitemap.xml" />
        {!en && <meta name="baidu-site-verification" content="codeva-WBaVRBwJzY" />}
        <meta name="build-version" content="v3-refined2" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
        />
        {/* 百度搜索自动推送（只在中文页） */}
        {!en && (
          <script dangerouslySetInnerHTML={{ __html: `
(function(){
    var bp = document.createElement('script');
    var curProtocol = window.location.protocol.split(':')[0];
    if (curProtocol === 'https') {
        bp.src = 'https://zz.bdstatic.com/linksubmit/push.js';
    }
    else {
        bp.src = 'http://push.zhanzhang.baidu.com/push.js';
    }
    var s = document.getElementsByTagName('script')[0];
    s.parentNode.insertBefore(bp, s);
})();
        `}} />
        )}
        {/* 头条搜索自动推送（只在中文页） */}
        {!en && (
          <script dangerouslySetInnerHTML={{ __html: `
(function(){
var el = document.createElement("script");
el.src = "https://lf1-cdn-tos.bytegoofy.com/goofy/ttzz/push.js?bd3020e0e17d6dc37071942fb2c9b17cddf52c09f976b092fa68baaa03c160ac45f9b46c8c41e6235de98982cdddb9785e566c8c06b0b36aec55fccc04fff972a6c09517809143b97aad1198018b8352";
el.id = "ttzz";
var s = document.getElementsByTagName("script")[0];
s.parentNode.insertBefore(el, s);
})();
        `}} />
        )}
      </head>
      <body className="min-h-screen flex flex-col bg-[#fafaf9] text-[#1a1a1a] overflow-x-hidden">
        <ErrorBoundary>
          <DonateOverlay />
          <LanguageProvider initialLang={lang}>
            <LangLinkFix />
          <FloatingButtons />
          <AuthProvider>
            <Header />
            <main className="flex-1 w-full px-4 py-5 sm:py-6 sm:max-w-4xl sm:mx-auto">
              {children}
            </main>
            <Footer />
          </AuthProvider>
          </LanguageProvider>
        </ErrorBoundary>
      </body>
    </html>
  )
}
