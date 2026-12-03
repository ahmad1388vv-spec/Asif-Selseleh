import { useEffect, useState } from 'react'
import { useT } from '../../store/useStore'

function untilWeekEnd() {
  const now = new Date()
  const end = new Date(now)
  const day = now.getDay()
  const daysToSunday = (7 - day) % 7
  end.setDate(now.getDate() + daysToSunday)
  end.setHours(23, 59, 59, 999)
  return Math.max(0, end.getTime() - now.getTime())
}

const pad = (n: number) => String(n).padStart(2, '0')

export default function DealsCountdown() {
  const t = useT()
  const [ms, setMs] = useState(untilWeekEnd())

  useEffect(() => {
    const id = window.setInterval(() => setMs(untilWeekEnd()), 1000)
    return () => window.clearInterval(id)
  }, [])

  const totalSeconds = Math.floor(ms / 1000)
  const days = Math.floor(totalSeconds / 86400)
  const hours = Math.floor((totalSeconds % 86400) / 3600)
  const minutes = Math.floor((totalSeconds % 3600) / 60)
  const seconds = totalSeconds % 60
  const cells = [
    { value: pad(days), label: 'D' },
    { value: pad(hours), label: 'H' },
    { value: pad(minutes), label: 'M' },
    { value: pad(seconds), label: 'S' },
  ]

  return (
    <div className="flex items-center gap-2">
      <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-ink-faint">
        {t('home.dealsEnds')}
      </span>
      <div className="flex items-center gap-1">
        {cells.map((c, i) => (
          <span key={c.label} className="flex items-center gap-1">
            <span className="tabular flex h-8 min-w-8 items-center justify-center rounded-lg bg-ink px-1.5 text-[12px] font-semibold text-ivory">
              {c.value}
            </span>
            {i < cells.length - 1 && <span className="text-[10px] text-ink-faint">:</span>}
          </span>
        ))}
      </div>
    </div>
  )
}
