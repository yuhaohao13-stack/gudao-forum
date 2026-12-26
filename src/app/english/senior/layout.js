import { localizeMetadata } from '@/lib/i18n-meta'
const zhMeta = {
  title: { absolute: '高中词汇与名著 - 古道论坛英语学习' },
  description: '高中英语学习，台湾学测4000字+指考7000字词汇3754词，高中英文名著阅读。适合高中生英语学习、大学入学考试备考。',
  keywords: '高中英语,台湾学测英文,指考英文词汇,高中英文书籍,学测4000字,指考7000词,英文原著阅读,高中英语学习',
  alternates: {
    canonical: 'https://www.gudaoforum.com/english/senior',
  },
}

export async function generateMetadata() {
  return localizeMetadata(zhMeta, '/english/senior')
}

export default function Layout({ children }) {
  return children
}
