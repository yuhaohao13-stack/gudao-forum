import { localizeMetadata } from '@/lib/i18n-meta'
const zhMeta = {
  title: {
    absolute: '唐诗三百首全集 - 古道论坛古典文学',
  },
  description: '古道论坛收录唐诗三百首304首全集，包含五言古诗、七言古诗、五言绝句、七言绝句、五言律诗、七言律诗、乐府等。',
  keywords: '唐诗三百首,古诗,五言绝句,七言绝句,唐诗赏析,古典诗词',
  alternates: {
    canonical: 'https://www.gudaoforum.com/poetry',
  },
}

export async function generateMetadata() {
  return localizeMetadata(zhMeta, '/poetry')
}

export default function Layout({ children }) {
  return children
}
