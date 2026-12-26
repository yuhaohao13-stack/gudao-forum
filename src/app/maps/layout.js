import { localizeMetadata } from '@/lib/i18n-meta'
const zhMeta = {
  title: {
    absolute: '古道论坛地图 - 中国地图与世界地图 | IP定位搜索',
  },
  description: '古道论坛地图功能，支持中国地图（高德瓦片）和世界地图（OSM），IP自动定位到你的位置，自由拖拽缩放搜索。',
  keywords: '中国地图,世界地图,在线地图,IP定位,古道论坛地图',
}

export async function generateMetadata() {
  return localizeMetadata(zhMeta, '/maps')
}

export default function Layout({ children }) {
  return children
}
