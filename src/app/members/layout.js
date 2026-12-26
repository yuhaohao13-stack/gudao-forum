import { localizeMetadata } from '@/lib/i18n-meta'
const zhMeta = {
  title: {
    absolute: '古道论坛会员列表 - 全球华人社区会员',
  },
  description: '古道论坛会员列表，查看社区成员。以文会友，以友辅仁，免费注册加入全球华人社区。',
  keywords: '古道论坛会员,华人社区,会员列表,以文会友,免费注册',
  alternates: {
    canonical: 'https://www.gudaoforum.com/members',
  },
}

export async function generateMetadata() {
  return localizeMetadata(zhMeta, '/members')
}

export default function Layout({ children }) {
  return children
}
