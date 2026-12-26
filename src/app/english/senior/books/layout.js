import { localizeMetadata } from '@/lib/i18n-meta'
const zhMeta = {
  title: { absolute: '高中英文书籍 - 5本经典原著阅读 | 古道论坛' },
  description: '高中英文名著阅读，5本经典原著：傲慢与偏见、圣诞颂歌、野性的呼唤、远大前程、白鲸记。公版正版全文阅读含词汇注释。',
  keywords: '高中英文书籍,英文名著阅读,傲慢与偏见英文版,圣诞颂歌英文,野性的呼唤英文,远大前程英文,白鲸记英文,英语文学阅读',
  alternates: {
    canonical: 'https://www.gudaoforum.com/english/senior/books',
  },
}

export async function generateMetadata() {
  return localizeMetadata(zhMeta, '/english/senior/books')
}

export default function Layout({ children }) {
  return children
}
