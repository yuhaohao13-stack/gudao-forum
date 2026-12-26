import { localizeMetadata } from '@/lib/i18n-meta'
const zhMeta = {
  title: {
    absolute: '古道论坛板块 - 论坛分类列表 | 科技生活文化',
  },
  description: '古道论坛板块列表，涵盖科技、生活、文化、资源等多领域。畅聊科技、分享生活、讨论文化，免费注册即刻加入。',
  keywords: '古道论坛板块,论坛分类,中文论坛,科技生活,以文会友,免费注册',
  alternates: {
    canonical: 'https://www.gudaoforum.com/board',
  },
}

export async function generateMetadata() {
  return localizeMetadata(zhMeta, '/board')
}

export default function BoardLayout({ children }) {
  return children
}
