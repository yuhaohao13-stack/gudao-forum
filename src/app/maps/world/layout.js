import { localizeMetadata } from '@/lib/i18n-meta'
const zhMeta = {
  title: { absolute: '世界地图 - 在线浏览 | 古道论坛' },
  description: '古道论坛世界地图（OSM），自由拖拽缩放浏览全球。',
  alternates: {
    canonical: 'https://www.gudaoforum.com/maps/world',
  },
}

export async function generateMetadata() {
  return localizeMetadata(zhMeta, '/maps/world')
}

export default function Layout({ children }) {
  return children
}
