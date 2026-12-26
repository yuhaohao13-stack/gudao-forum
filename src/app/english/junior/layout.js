import { localizeMetadata } from '@/lib/i18n-meta'
const zhMeta = {
  title: { absolute: '初中词汇与名著 - 古道论坛英语学习' },
  description: '初中英语学习，中考英语词汇表1815词（教育部课程标准），初中英文名著阅读。适合初中生英语学习、中考备考。',
  keywords: '初中英语,中考英语词汇,中考词汇表,初中英文书籍,中考英语单词,中考备考,初中英语学习,中考英语1815词',
  alternates: {
    canonical: 'https://www.gudaoforum.com/english/junior',
  },
}

export async function generateMetadata() {
  return localizeMetadata(zhMeta, '/english/junior')
}

export default function Layout({ children }) {
  return children
}
