import { NextResponse } from 'next/server'

// 2026-12-19 已迁到自建 PostgreSQL：一次性 Supabase 迁移端点已停用
export async function POST() {
  return NextResponse.json({ ok: true, note: 'migrate endpoint disabled (self-hosted postgres)' }, { status: 410 })
}
