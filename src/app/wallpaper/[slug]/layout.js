import CATEGORIES from '@/data/wallpapers'
import { wpCatEn } from '@/data/wallpapers-en'
import { localizeMetadata } from '@/lib/i18n-meta'

export async function generateMetadata({ params }) {
  const { slug } = await params
  const category = CATEGORIES.find(c => c.id === slug)
  if (!category) return { title: '古道论坛高清壁纸' }
  const enCat = wpCatEn(slug)
  const zhMeta = {
    title: { absolute: category.name + '壁纸 - 高清免费下载 | 古道论坛' },
    description: category.name + '高清壁纸：' + category.desc + ' 桌面1920×1080+手机1080×1920，免费下载。',
    keywords: category.keywords || (category.name + '壁纸,高清壁纸,免费壁纸'),
    alternates: { canonical: 'https://www.gudaoforum.com/wallpaper/' + slug },
  }
  const enOverride = enCat ? {
    title: enCat.name + ' Wallpapers — Free HD Downloads (Desktop & Mobile) | Gudao Forum',
    description: enCat.name + ' HD wallpapers: ' + enCat.desc + '. Desktop 1920×1080 and mobile 1080×1920, free to download on Gudao Forum.',
    keywords: enCat.name.toLowerCase() + ' wallpapers, ' + enCat.name.toLowerCase() + ' wallpaper, free HD wallpapers, desktop wallpaper, phone wallpaper, 4K wallpaper',
  } : null
  return localizeMetadata(zhMeta, '/wallpaper/' + slug, enOverride)
}

export default function WallpaperCategoryLayout({ children }) {
  return children
}
