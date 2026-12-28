import { NextResponse } from 'next/server'
import { updateSession } from '@/lib/supabase/middleware'

// 轻型内存限流（第一道防线 — 捕获同一实例内的突发请求）
// 跨实例的精确限流由各 API route 内调用 Supabase RPC 完成
const rateLimitMap = new Map()

const RATE_LIMIT = { windowMs: 60_000, maxRequests: { default: 120, api: 60, auth: 20, } }

function getRateLimitKey(request) {
  const forwarded = request.headers.get('x-forwarded-for') || request.headers.get('x-real-ip') || 'unknown'
  return `${forwarded.split(',')[0].trim()}:${request.nextUrl.pathname}`
}

function checkLocalRateLimit(key, limit) {
  const now = Date.now()
  const record = rateLimitMap.get(key)
  if (!record || now - record.windowStart > RATE_LIMIT.windowMs) {
    rateLimitMap.set(key, { windowStart: now, count: 1 })
    return { allowed: true, remaining: limit - 1 }
  }
  if (record.count >= limit) return { allowed: false, remaining: 0 }
  record.count++
  return { allowed: true, remaining: limit - record.count }
}

// 定期清理
if (typeof setInterval !== 'undefined') {
  setInterval(() => {
    const now = Date.now()
    for (const [key, record] of rateLimitMap) {
      if (now - record.windowStart > RATE_LIMIT.windowMs) rateLimitMap.delete(key)
    }
  }, 120_000)
}

// 把 Supabase 会话刷新产生的 Set-Cookie 搬到我们自己的响应上
function copySetCookies(from, to) {
  try {
    const list = typeof from.headers.getSetCookie === 'function' ? from.headers.getSetCookie() : []
    if (list && list.length) {
      list.forEach(c => to.headers.append('set-cookie', c))
      return
    }
    const sc = from.headers.get('set-cookie')
    if (sc) to.headers.append('set-cookie', sc)
  } catch {}
}

export async function middleware(request) {
  const { pathname } = request.nextUrl

  // 静态资源跳过
  const isStatic = /\.(?:svg|png|jpg|jpeg|gif|webp|ico|css|js|json|xml|txt|mp4|webm|pdf|woff2?)$/.test(pathname)
  if (!isStatic) {
    let limit = RATE_LIMIT.maxRequests.default
    if (pathname.startsWith('/api/')) limit = RATE_LIMIT.maxRequests.api
    else if (pathname === '/login' || pathname === '/register') limit = RATE_LIMIT.maxRequests.auth

    // 内存限流（第一道防线）
    const key = getRateLimitKey(request)
    const { allowed } = checkLocalRateLimit(key, limit)

    if (!allowed) {
      return new Response('429 Too Many Requests', {
        status: 429,
        headers: {
          'Retry-After': '60',
          'X-RateLimit-Reset': String(Math.ceil(Date.now() / 1000) + 60),
          'Cache-Control': 'no-store',
        },
      })
    }
  }

  // /en 前缀 → 内部 rewrite 到原路径；语言判定/跳转在 RootLayout（Node 运行时，可用 geoip-lite）
  const isEnPath = pathname === '/en' || pathname.startsWith('/en/')
  const basePath = isEnPath ? (pathname.slice(3) || '/') : pathname
  const requestHeaders = new Headers(request.headers)
  requestHeaders.set('x-site-path', basePath)
  requestHeaders.set('x-site-search', request.nextUrl.search || '')
  requestHeaders.set('x-site-en', isEnPath ? '1' : '0')

  // 私有页 noindex（GSC 2026-12-28：/login /register /profile /messages 要带 X-Robots-Tag noindex）
  const isNoIndex = /^\/(login|register|profile|messages)(\/|$)/.test(basePath)

  // Supabase session 刷新（保持原有登录态逻辑）
  const sessionRes = await updateSession(request)

  if (isEnPath) {
    const url = request.nextUrl.clone()
    url.pathname = basePath
    const res = NextResponse.rewrite(url, { request: { headers: requestHeaders } })
    copySetCookies(sessionRes, res)
    res.headers.set('Content-Language', 'en')
    res.headers.set('Vary', 'Cookie, X-Forwarded-For')
    if (isNoIndex) res.headers.set('X-Robots-Tag', 'noindex, follow')
    return res
  }

  const res = NextResponse.next({ request: { headers: requestHeaders } })
  copySetCookies(sessionRes, res)
  if (isNoIndex) res.headers.set('X-Robots-Tag', 'noindex, follow')
  return res
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico|manifest|sw).*)'],
}
