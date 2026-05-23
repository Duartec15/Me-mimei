'use client'

import { useState, useEffect } from 'react'
import { cn } from '@/lib/utils'

interface CountdownProps {
  targetDate: Date
  className?: string
  onComplete?: () => void
}

interface TimeLeft {
  hours: number
  minutes: number
  seconds: number
}

export function Countdown({ targetDate, className, onComplete }: CountdownProps) {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({ hours: 0, minutes: 0, seconds: 0 })
  const [isComplete, setIsComplete] = useState(false)

  useEffect(() => {
    const calculateTimeLeft = () => {
      const now = new Date().getTime()
      const target = targetDate.getTime()
      const difference = target - now

      if (difference <= 0) {
        setIsComplete(true)
        onComplete?.()
        return { hours: 0, minutes: 0, seconds: 0 }
      }

      const hours = Math.floor(difference / (1000 * 60 * 60))
      const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60))
      const seconds = Math.floor((difference % (1000 * 60)) / 1000)

      return { hours, minutes, seconds }
    }

    setTimeLeft(calculateTimeLeft())

    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft())
    }, 1000)

    return () => clearInterval(timer)
  }, [targetDate, onComplete])

  const formatNumber = (num: number) => num.toString().padStart(2, '0')

  if (isComplete) {
    return (
      <div className={cn("flex items-center gap-2 text-destructive font-bold", className)}>
        <span>Oferta encerrada</span>
      </div>
    )
  }

  return (
    <div className={cn("flex items-center gap-1", className)}>
      <TimeBlock value={formatNumber(timeLeft.hours)} label="h" />
      <span className="text-primary font-bold">:</span>
      <TimeBlock value={formatNumber(timeLeft.minutes)} label="m" />
      <span className="text-primary font-bold">:</span>
      <TimeBlock value={formatNumber(timeLeft.seconds)} label="s" />
    </div>
  )
}

function TimeBlock({ value, label }: { value: string; label: string }) {
  return (
    <div className="flex items-baseline gap-0.5">
      <span className="rounded bg-primary/20 px-2 py-1 font-mono text-lg font-bold text-primary tabular-nums">
        {value}
      </span>
      <span className="text-xs text-muted-foreground">{label}</span>
    </div>
  )
}
