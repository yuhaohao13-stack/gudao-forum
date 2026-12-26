import { localizeMetadata } from '@/lib/i18n-meta'
const zhMeta = {
  title: {
    absolute: '彩票模拟器 - 双色球大乐透3D4DTOTO在线摇奖',
  },
  description: '古道论坛彩票模拟器，支持福彩双色球、体彩大乐透、福彩3D、新加坡4D、新加坡TOTO等在线摇奖模拟。免费体验彩票开奖模拟，学习彩票规则，娱乐休闲必备。',
  keywords: ['彩票模拟器', '双色球', '大乐透', '福彩3D', '新加坡4D', 'TOTO', '福彩双色球', '体彩大乐透', '在线摇奖', '彩票开奖模拟', '古道论坛'],
  openGraph: {
    title: '🎰 彩票模拟器 — 古道论坛',
    description: '双色球·大乐透·3D·4D·TOTO — 在线摇奖模拟，欢迎体验',
    url: 'https://www.gudaoforum.com/lottery',
    type: 'website',
  },
  alternates: { canonical: 'https://www.gudaoforum.com/lottery' },
}

export async function generateMetadata() {
  return localizeMetadata(zhMeta, '/lottery')
}

export default function LotteryLayout({ children }) {
  return children
}
