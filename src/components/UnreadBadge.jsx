'use client'

import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { useAuth } from './AuthProvider'

export default function UnreadBadge({ className = '' }) {
  const { user } = useAuth()
  const [count, setCount] = useState(0)
  const supabase = createClient()

  useEffect(() => {
    if (!user) return

    let cancelled = false
    let sub = null

    const fetchCount = async () => {
      try {
        const { count: c } = await supabase
          .from('private_messages')
          .select('id', { count: 'exact', head: true })
          .eq('receiver_id', user.id)
          .is('read_at', null)
        if (!cancelled) setCount(c || 0)
      } catch (e) {
        // 表不存在时忽略
        console.log('UnreadBadge: table not available (yet)')
      }
    }

    fetchCount()

    // 轮询未读数（自建后端无 Realtime，每 15 秒刷新一次）
    const interval = setInterval(fetchCount, 15000)

    return () => {
      cancelled = true
      clearInterval(interval)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user?.id])

  if (count === 0) return null

  return (
    <span className={`inline-flex items-center justify-center min-w-[18px] h-[18px] px-1 rounded-full bg-[#c23531] text-white text-[10px] font-bold leading-none ${className}`}>
      {count > 99 ? '99+' : count}
    </span>
  )
}
