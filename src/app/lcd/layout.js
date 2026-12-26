import { localizeMetadata } from '@/lib/i18n-meta'
const zhMeta = {
  title: '电脑液晶通用查询 - 液晶屏通用型号对照',
  description: '输入液晶编号（如 NV156FHM-N4V、LP140WH2）或电脑型号，查询同规格可通用液晶屏型号与对应电脑品牌机型。注册会员免费使用。',
  keywords: '电脑液晶通用查询,笔记本屏幕通用型号,液晶屏型号对照,NV156FHM 通用,laptop LCD panel compatibility,cross reference,古道论坛',
  alternates: {
    canonical: 'https://www.gudaoforum.com/lcd',
  },
}

export async function generateMetadata() {
  return localizeMetadata(zhMeta, '/lcd')
}

export default function LcdLayout({ children }) {
  return children
}
