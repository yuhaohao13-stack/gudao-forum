import { localizeMetadata } from '@/lib/i18n-meta'
const zhMeta = {
  title: { absolute: '中考英语词汇表1815词 - 古道论坛' },
  description: '中考英语词汇表，教育部《义务教育英语课程标准》词汇，共1815词。带音标和中文释义，每页75词三列显示，支持搜索。',
  keywords: '中考英语词汇表,中考英语单词,中考词汇1815词,初中英语词汇,中考英语音标,义务教育英语课程标准词汇',
  alternates: {
    canonical: 'https://www.gudaoforum.com/english/junior/vocab',
  },
}

export async function generateMetadata() {
  return localizeMetadata(zhMeta, '/english/junior/vocab')
}

export default function Layout({ children }) {
  return children
}
