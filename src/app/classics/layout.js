import { localizeMetadata } from '@/lib/i18n-meta'
const zhMeta = {
  title: {
    absolute: '古道论坛古典文学 - 唐诗三百首四大名著成语故事',
  },
  description: '古道论坛古典文学大全，包括唐诗三百首（304首）、四大名著（水浒传/三国演义/红楼梦/西游记）、成语故事300篇、谚语故事80篇。',
  keywords: '古典文学,唐诗三百首,四大名著,水浒传,三国演义,红楼梦,西游记,成语故事,谚语故事',
  alternates: {
    canonical: 'https://www.gudaoforum.com/classics',
  },
}

export async function generateMetadata() {
  return localizeMetadata(zhMeta, '/classics')
}

export default function Layout({ children }) {
  return children
}
