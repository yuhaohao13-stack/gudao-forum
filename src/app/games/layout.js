import { localizeMetadata } from '@/lib/i18n-meta'
const zhMeta = {
  title: '古道论坛游戏娱乐厅 - 18款免费在线小游戏，离线畅玩',
  description: '古道论坛提供18款免费在线小游戏：赛车、超级玛丽、打靶、贪吃蛇、俄罗斯方块、2048、扫雷等。纯前端Canvas开发，加载后断网也能玩。无需注册即可畅玩！',
  keywords: '在线小游戏,免费游戏,网页游戏,赛车游戏,超级玛丽,贪吃蛇,俄罗斯方块,扫雷,2048,打砖块,Flappy Bird,恐龙跑酷,打地鼠,吃豆人,太空侵略者,记忆翻牌,乒乓球,跳跳乐,行星防御,数字华容道,在线玩,无需注册,离线游戏,古道论坛',
  openGraph: {
    title: '古道论坛游戏娱乐厅 - 18款免费在线小游戏',
    description: '纯前端Canvas开发的18款免费小游戏，加载后可离线畅玩。赛车、超级玛丽、贪吃蛇、俄罗斯方块等。',
    url: 'https://www.gudaoforum.com/games',
    siteName: '古道论坛',
    type: 'website',
  },
  alternates: { canonical: 'https://www.gudaoforum.com/games' },
}

export async function generateMetadata() {
  return localizeMetadata(zhMeta, '/games')
}

export default function GamesLayout({ children }) {
  return children
}
