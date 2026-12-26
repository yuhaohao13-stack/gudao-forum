import { localizeMetadata } from '@/lib/i18n-meta'
const zhMeta = {
  robots: {
    index: false,
    follow: false,
  },
}

export async function generateMetadata() {
  return localizeMetadata(zhMeta, '/new-thread')
}

export default function Layout({ children }) {
  return children
}
