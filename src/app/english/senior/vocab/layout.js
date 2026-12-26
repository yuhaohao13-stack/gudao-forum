import { localizeMetadata } from '@/lib/i18n-meta'
const zhMeta = {
  title: { absolute: '台湾高中英语词汇3754词 - 古道论坛' },
  description: '台湾大学学测4000字+指考7000字词汇表，共3754个基础词汇。带中文释义，每页75词三列显示，支持搜索。',
  keywords: '台湾学测英文词汇,指考英文词汇,高中英语词汇表,学测4000字,指考7000词,台湾高中英文,大学入学考试英文',
  alternates: {
    canonical: 'https://www.gudaoforum.com/english/senior/vocab',
  },
}

export async function generateMetadata() {
  return localizeMetadata(zhMeta, '/english/senior/vocab')
}

export default function Layout({ children }) {
  return children
}
