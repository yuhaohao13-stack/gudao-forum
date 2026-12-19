import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import fs from 'fs/promises'
import path from 'path'

export const runtime = 'nodejs'

const ROOT = process.env.UPLOAD_DIR || '/var/www/uploads'
const ALLOWED = ['image/jpeg', 'image/png', 'image/gif', 'image/webp']
const MAX_SIZE = 5 * 1024 * 1024

// 论坛图片本地上传：写入服务器 /var/www/uploads/forum/...，由 nginx /uploads/ 直接提供
export async function POST(request) {
  try {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return NextResponse.json({ success: false, message: '请先登录' }, { status: 401 })

    const form = await request.formData()
    const file = form.get('file')
    const scope = String(form.get('scope') || 'threads')
    if (!(file instanceof File)) return NextResponse.json({ success: false, message: '缺少文件' }, { status: 400 })
    if (!ALLOWED.includes(file.type)) return NextResponse.json({ success: false, message: '不支持的图片格式' }, { status: 400 })
    if (file.size > MAX_SIZE) return NextResponse.json({ success: false, message: '图片不能超过 5MB' }, { status: 400 })

    const buf = Buffer.from(await file.arrayBuffer())
    const ext = (file.name.split('.').pop() || 'jpg').toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 5) || 'jpg'
    const name = `${Date.now()}_${Math.random().toString(36).slice(2, 8)}.${ext}`
    const sub = scope === 'pm' ? `forum/pm/${user.id}` : 'forum/threads'
    const dir = path.join(ROOT, sub)
    await fs.mkdir(dir, { recursive: true })
    await fs.writeFile(path.join(dir, name), buf, { mode: 0o644 })
    return NextResponse.json({ success: true, url: `/uploads/${sub}/${name}` })
  } catch (err) {
    console.error('upload error:', err)
    return NextResponse.json({ success: false, message: '上传失败' }, { status: 500 })
  }
}
