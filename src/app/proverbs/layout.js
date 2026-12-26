import { localizeMetadata } from '@/lib/i18n-meta'
const zhMeta = {
  title: {
    absolute: '谚语故事80篇 - 古道论坛古典文学',
  },
  description: '古道论坛收录谚语故事80篇，民间智慧、生活哲理、传统谚语。',
  keywords: '谚语故事,民间谚语,生活哲理,中华谚语,俗语大全',
  alternates: {
    canonical: 'https://www.gudaoforum.com/proverbs',
  },
}

export async function generateMetadata() {
  return localizeMetadata(zhMeta, '/proverbs')
}

export default function Layout({ children }) {
  return children
}
