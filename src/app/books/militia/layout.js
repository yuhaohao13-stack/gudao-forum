import { localizeMetadata } from '@/lib/i18n-meta'
const zhMeta = {
  title: {
    absolute: '民兵训练手册 · 在线阅读（626页） | 古道论坛',
  },
  description:
    '1976年《民兵训练手册》在线全文阅读，共626页，涵盖军事训练、战术基础、野外生存与战地救护，历史军事资料原件扫描。',
  keywords:
    '民兵训练手册,民兵军事训练,1976年军事手册,在线阅读,军事资料,野外生存,战地救护,古道论坛',
  alternates: {
    canonical: 'https://www.gudaoforum.com/books/militia',
  },
}

export async function generateMetadata() {
  return localizeMetadata(zhMeta, '/books/militia')
}

export default function MilitiaBookLayout({ children }) {
  return children
}
