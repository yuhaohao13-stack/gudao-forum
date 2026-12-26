import { localizeMetadata } from '@/lib/i18n-meta'
const zhMeta = {
  title: { absolute: '初中英文书籍 - 5本经典原著阅读 | 古道论坛' },
  description: '初中英文名著阅读，5本经典原著：鲁滨逊漂流记、爱丽丝梦游仙境、汤姆索亚历险记、金银岛、绿野仙踪。公版正版全文阅读。',
  keywords: '初中英文书籍,英文名著阅读,鲁滨逊漂流记英文版,爱丽丝梦游仙境英文,汤姆索亚历险记英文,金银岛英文,绿野仙踪英文,青少年英语阅读',
  alternates: {
    canonical: 'https://www.gudaoforum.com/english/junior/books',
  },
}

export async function generateMetadata() {
  return localizeMetadata(zhMeta, '/english/junior/books')
}

export default function Layout({ children }) {
  return children
}
