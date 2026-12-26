import { localizeMetadata } from '@/lib/i18n-meta'
const zhMeta = {
  title: {
    absolute: '古道论坛社区规则 - 用户协议隐私政策免责声明',
  },
  description: '古道论坛社区规则，包含用户协议、隐私政策、举报功能、删除违法内容、禁止发布内容、免责声明等。',
  keywords: '社区规则,用户协议,隐私政策,免责声明,论坛规则',
  alternates: {
    canonical: 'https://www.gudaoforum.com/rules',
  },
}

export async function generateMetadata() {
  return localizeMetadata(zhMeta, '/rules')
}

export default function Layout({ children }) {
  return children
}
