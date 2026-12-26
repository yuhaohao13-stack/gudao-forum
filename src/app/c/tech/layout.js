import { localizeMetadata } from '@/lib/i18n-meta'
const zhMeta = {
  title: {
    absolute: '维修案例 - 品牌分类与案例列表 | 古道论坛',
  },
  description: '古道论坛维修案例板块：按品牌分类的手机/电脑维修案例，最新维修案例、热门维修案例，支持搜索。',
  keywords: '维修案例,手机维修,芯片级维修,苹果维修,三星维修,华为维修,小米维修,主板维修,屏幕维修,不开机维修',
  alternates: {
    canonical: 'https://www.gudaoforum.com/c/tech',
  },
}

export async function generateMetadata() {
  return localizeMetadata(zhMeta, '/c/tech')
}

export default function TechBoardLayout({ children }) {
  return children
}
