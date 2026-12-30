'use client'

import Link from 'next/link'
import { Gamepad2, ChevronLeft } from 'lucide-react'
import { useLanguage } from '@/lib/LanguageContext'

const GAMES = [
  { slug: 'racing', name: '🏎️ 赛车', nameEn: '🏎️ Car Racing', desc: '躲避来车，无尽狂飙', descEn: 'Dodge oncoming traffic and race forever', tag: '已上线' },
  { slug: 'mario', name: '🍄 超级玛丽', nameEn: '🍄 Super Mario', desc: '经典平台跳跃，勇闯关卡', descEn: 'Classic platform jumping through the levels', tag: '已上线' },
  { slug: 'target', name: '🎯 打靶', nameEn: '🎯 Target Practice', desc: '限时60秒，射击移动靶', descEn: '60 seconds to shoot moving targets', tag: '已上线' },
  { slug: 'memory', name: '🧠 记忆翻牌', nameEn: '🧠 Memory Match', desc: '翻牌配对，考验记忆力', descEn: 'Flip cards and match pairs to test your memory', tag: '已上线' },
  { slug: 'puzzle', name: '🧩 数字华容道', nameEn: '🧩 Number Slide', desc: '滑动方块，复原顺序', descEn: 'Slide the tiles back into order', tag: '已上线' },
  { slug: 'defender', name: '🪐 行星防御', nameEn: '🪐 Planet Defense', desc: '保卫行星，击碎陨石', descEn: 'Defend the planet and smash the meteors', tag: '已上线' },
  { slug: 'bounce', name: '🐱 跳跳乐', nameEn: '🐱 Bounce Up', desc: '不断跳跃，越跳越高', descEn: 'Keep bouncing higher and higher', tag: '已上线' },
  { slug: 'pong', name: '🕹️ 乒乓球', nameEn: '🕹️ Pong', desc: '经典乒乓，挑战AI', descEn: 'Classic table tennis against the AI', tag: '已上线' },
  { slug: 'snake', name: '🐍 贪吃蛇', nameEn: '🐍 Snake', desc: '经典贪吃蛇，吃食物变长，别撞墙别咬自己', descEn: 'Eat to grow, avoid the walls and your own tail', tag: '已上线' },
  { slug: 'tetris', name: '🧱 俄罗斯方块', nameEn: '🧱 Tetris', desc: '经典方块堆叠，消行得分，挑战极限', descEn: 'Stack the falling blocks, clear lines, chase the high score', tag: '已上线' },
  { slug: 'breakout', name: '🏓 打砖块', nameEn: '🏓 Breakout', desc: '挡板接球打砖块，全消即胜', descEn: 'Bounce the ball off the paddle and clear every brick', tag: '已上线' },
  { slug: '2048', name: '🔢 2048', nameEn: '🔢 2048', desc: '合并数字方块，挑战2048！', descEn: 'Merge the tiles and reach 2048!', tag: '已上线' },
  { slug: 'whackamole', name: '🔨 打地鼠', nameEn: '🔨 Whack-a-Mole', desc: '限时30秒，疯狂点击打地鼠', descEn: '30 seconds of frantic mole whacking', tag: '已上线' },
  { slug: 'invaders', name: '👾 太空侵略者', nameEn: '👾 Space Invaders', desc: '射击入侵者，保卫地球', descEn: 'Shoot the invaders and defend the Earth', tag: '已上线' },
  { slug: 'pacman', name: '🟡 吃豆人', nameEn: '🟡 Pac-Man', desc: '迷宫吃豆，躲避鬼怪', descEn: 'Eat dots in the maze and dodge the ghosts', tag: '已上线' },
  { slug: 'minesweeper', name: '💣 扫雷', nameEn: '💣 Minesweeper', desc: '推理排雷，步步为营', descEn: 'Use logic to flag the mines, one careful step at a time', tag: '已上线' },
  { slug: 'dino', name: '🏃 恐龙跑酷', nameEn: '🏃 Dino Runner', desc: '无尽跑酷，跳跃躲避障碍', descEn: 'Endless runner — jump over the obstacles', tag: '已上线' },
  { slug: 'flappy', name: '🐦 Flappy Bird', nameEn: '🐦 Flappy Bird', desc: '点击穿越管道，停不下来', descEn: 'Tap through the pipes — you will not stop', tag: '已上线' },
]

export default function GamesPage() {
  const { lang } = useLanguage()
  const en = lang === 'en'
  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <Link href="/" className="flex items-center gap-1.5 text-sm text-[#888] hover:text-[#1a1a1a] transition-colors">
          <ChevronLeft size={18} />
          {en ? 'Back to home' : '返回首页'}
        </Link>
      </div>

      <div className="text-center">
        <div className="text-4xl mb-3">🎮</div>
        <h1 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a]">{en ? 'Arcade' : '游戏娱乐厅'}</h1>
        <p className="text-sm text-[#888] mt-2">{en ? 'All 18 games are live — load once and play offline' : '全部18款游戏已上线，加载后可离线畅玩'}</p>
      </div>

      <section>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
          {GAMES.map((g, i) => {
            const full = en ? (g.nameEn || g.name) : g.name
            return (
            <Link key={g.slug} href={`/games/${g.slug}`}
              className="group block bg-white border border-[#ece8e0] rounded-xl p-4 transition-all hover:border-[#c23531] hover:shadow-md hover:-translate-y-1">
              <div className="text-3xl mb-2">{full.split(' ')[0]}</div>
              <div className="font-semibold text-sm text-[#1a1a1a]">{full.split(' ').slice(1).join(' ')}</div>
              <div className="text-xs text-[#aaa] mt-1.5 leading-relaxed">{en ? (g.descEn || g.desc) : g.desc}</div>
              <div className="mt-2">
                <span className="inline-block text-[10px] font-medium px-2 py-0.5 rounded-full bg-[#e8f5e9] text-[#2e7d32]">{en ? 'Play now' : '立即玩'}</span>
              </div>
            </Link>
            )
          })}
        </div>
      </section>

      <div className="text-center pt-4 pb-8">
        <div className="inline-block bg-[#f5f5f5] rounded-xl px-5 py-3">
          <p className="text-xs text-[#888]">
            {en
              ? <>🎮 Every game is pure front-end Canvas — after the first load you can <strong className="text-[#1a1a1a]">play offline</strong>.</>
              : <>🎮 所有游戏为纯前端Canvas开发，首次加载后
            <strong className="text-[#1a1a1a]">断网也能玩</strong></>}
          </p>
        </div>
      </div>
    </div>
  )
}
