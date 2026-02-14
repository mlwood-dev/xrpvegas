import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { countdownTarget } from '../data/content'

function pad(n: number) {
  return n.toString().padStart(2, '0')
}

function getRemaining(target: string) {
  const now = new Date().getTime()
  const end = new Date(target).getTime()
  const d = Math.max(0, end - now)
  return {
    days: Math.floor(d / (1000 * 60 * 60 * 24)),
    hours: Math.floor((d % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
    minutes: Math.floor((d % (1000 * 60 * 60)) / (1000 * 60)),
    seconds: Math.floor((d % (1000 * 60)) / 1000),
  }
}

const labels = ['Days', 'Hours', 'Minutes', 'Seconds'] as const

export function Countdown() {
  const [remaining, setRemaining] = useState(() => getRemaining(countdownTarget))

  useEffect(() => {
    const t = setInterval(() => setRemaining(getRemaining(countdownTarget)), 1000)
    return () => clearInterval(t)
  }, [])

  const values = [remaining.days, remaining.hours, remaining.minutes, remaining.seconds]

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4, duration: 0.5 }}
      className="flex flex-wrap justify-center gap-3 sm:gap-6"
    >
      {values.map((value, i) => (
        <div key={labels[i]} className="flex flex-col items-center">
          <div className="w-16 sm:w-20 h-16 sm:h-20 rounded-xl bg-surface-800/80 border border-surface-600 flex items-center justify-center backdrop-blur-sm">
            <span className="font-display font-bold text-2xl sm:text-3xl text-white tabular-nums">
              {pad(value)}
            </span>
          </div>
          <span className="mt-2 text-xs sm:text-sm text-surface-400 uppercase tracking-wider">
            {labels[i]}
          </span>
        </div>
      ))}
    </motion.div>
  )
}
