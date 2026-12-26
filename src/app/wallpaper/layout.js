import { localizeMetadata } from '@/lib/i18n-meta'
const zhMeta = {
  title: {
    absolute: '古道论坛高清壁纸 - 免费壁纸下载 | 10大分类',
  },
  description: '古道论坛高清壁纸库，10大分类×5套壁纸，桌面1920×1080+手机1080×1920。杂志封面、火星宇宙、人物写真、山川树木等。',
  keywords: '高清壁纸,免费壁纸,壁纸下载,桌面壁纸,手机壁纸,4K壁纸',
  alternates: { canonical: 'https://www.gudaoforum.com/wallpaper' },
}

export async function generateMetadata() {
  return localizeMetadata(zhMeta, '/wallpaper')
}

export default function Layout({ children }) {
  return children
}
