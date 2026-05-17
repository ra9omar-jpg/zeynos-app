import { useState, useEffect } from 'react'

interface DealCountdownProps {
  endsAt: Date
  label: string
}

function formatTimeLeft(endsAt: Date): string {
  const diff = endsAt.getTime() - Date.now()
  if (diff <= 0) return 'Udløbet'

  const totalSeconds = Math.floor(diff / 1000)
  const hours = Math.floor(totalSeconds / 3600)
  const minutes = Math.floor((totalSeconds % 3600) / 60)
  const seconds = totalSeconds % 60

  const hh = String(hours).padStart(2, '0')
  const mm = String(minutes).padStart(2, '0')
  const ss = String(seconds).padStart(2, '0')

  return `${hh}:${mm}:${ss}`
}

export default function DealCountdown({ endsAt, label }: DealCountdownProps) {
  const [timeLeft, setTimeLeft] = useState<string>(() => formatTimeLeft(endsAt))

  useEffect(() => {
    if (timeLeft === 'Udløbet') return

    const id = setInterval(() => {
      const next = formatTimeLeft(endsAt)
      setTimeLeft(next)
      if (next === 'Udløbet') clearInterval(id)
    }, 1000)

    return () => clearInterval(id)
  }, [endsAt])

  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '8px',
        background: 'rgba(0,0,0,0.06)',
        backdropFilter: 'blur(8px)',
        borderRadius: '9999px',
        padding: '8px 16px',
        border: '1px solid rgba(0,0,0,0.1)',
      }}
    >
      <span
        className="material-symbols-outlined"
        style={{ fontSize: '16px', color: '#C4520A' }}
      >
        timer
      </span>
      <span
        style={{
          fontFamily: 'Inter, sans-serif',
          fontSize: '12px',
          fontWeight: 600,
          color: '#C4520A',
          letterSpacing: '0.04em',
        }}
      >
        {label} {timeLeft}
      </span>
    </div>
  )
}
