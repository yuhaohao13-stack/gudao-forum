import { localizeMetadata } from '@/lib/i18n-meta'
const zhMeta = {
  title: { absolute: '中国地图 - 省市浏览 | 古道论坛' },
  description: '古道论坛中国地图（高德瓦片），自由拖拽缩放浏览各省市。',
  alternates: {
    canonical: 'https://www.gudaoforum.com/maps/china',
  },
}

export async function generateMetadata() {
  return localizeMetadata(zhMeta, '/maps/china')
}

export default function Layout({ children }) {
  return children
}
