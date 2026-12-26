import { localizeMetadata } from '@/lib/i18n-meta'
const zhMeta = {
  title: {
    absolute: '古道论坛搜索 - 搜索帖子内容',
  },
  description: '古道论坛搜索功能，搜索论坛帖子、话题、用户等内容。',
  keywords: '论坛搜索,帖子搜索,内容搜索,古道论坛搜索',
  alternates: {
    canonical: 'https://www.gudaoforum.com/search',
  },
}

export async function generateMetadata() {
  return localizeMetadata(zhMeta, '/search')
}

export default function Layout({ children }) {
  return children
}
