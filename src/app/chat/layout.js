import { localizeMetadata } from '@/lib/i18n-meta'
const zhMeta = {
  title: {
    absolute: '古道论坛聊天室 - 全球华人在线聊天交友 | 免费中文聊天',
  },
  description: '古道论坛聊天室，全球华人在线聊天交友平台。免费注册即可参与聊天，支持好友系统、在线状态显示。以文会友，畅聊生活。',
  keywords: '古道论坛聊天室,华人聊天,在线聊天,聊天交友,中文聊天室,免费聊天',
  alternates: {
    canonical: 'https://www.gudaoforum.com/chat',
  },
}

export async function generateMetadata() {
  return localizeMetadata(zhMeta, '/chat')
}

export default function ChatLayout({ children }) {
  return children
}
