import { localizeMetadata } from '@/lib/i18n-meta'
const zhMeta = {
  title: {
    absolute: '古道论坛英语学习 - 免费英语教材 | 国际中文社区',
  },
  description: '古道论坛英语学习频道，提供英语学习资料与交流。以文会友，免费注册加入。',
  keywords: '英语学习,英语教材,华人学英语,古道论坛英语,免费英语',
  alternates: { canonical: 'https://www.gudaoforum.com/english' },
}

export async function generateMetadata() {
  return localizeMetadata(zhMeta, '/english')
}

export default function Layout({ children }) {
  return children
}
