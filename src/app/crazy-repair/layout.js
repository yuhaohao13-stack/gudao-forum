import { localizeMetadata } from '@/lib/i18n-meta'
const zhMeta = {
  title: {
    absolute: 'Crazy维修介绍 - 威海手机电脑维修 | 古道论坛',
  },
  description: 'Crazy维修2007年至今奋斗在维修一线，免费检测先报价，30天质保。手机、电脑、平板维修案例尽在古道论坛。',
  keywords: 'Crazy维修,威海手机维修,威海电脑维修,维修案例,手机维修,电脑维修',
  alternates: {
    canonical: 'https://www.gudaoforum.com/crazy-repair',
  },
}

export async function generateMetadata() {
  return localizeMetadata(zhMeta, '/crazy-repair')
}

export default function Layout({ children }) {
  return children
}
