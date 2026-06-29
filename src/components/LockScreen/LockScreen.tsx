import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { useClock } from '../../hooks/useClock'

const BOOT_LINES = [
  'init: portfolio-os v1.0',
  'mounting: react · zustand · framer-motion',
  'building window manager... ok',
  'индексация услуг и проектов... ok',
]

interface LockScreenProps {
  onUnlock: () => void
}

export function LockScreen({ onUnlock }: LockScreenProps) {
  const { time, date } = useClock()
  const [visibleLines, setVisibleLines] = useState(0)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    if (visibleLines >= BOOT_LINES.length) {
      const t = setTimeout(() => setReady(true), 280)
      return () => clearTimeout(t)
    }
    const t = setTimeout(() => setVisibleLines((v) => v + 1), 380)
    return () => clearTimeout(t)
  }, [visibleLines])

  useEffect(() => {
    if (!ready) return
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Enter' || e.key === ' ') onUnlock()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [ready, onUnlock])

  return (
    <motion.div
      role="button"
      tabIndex={0}
      aria-label="Нажмите, чтобы войти в систему"
      onClick={() => ready && onUnlock()}
      exit={{ opacity: 0, y: -64, transition: { duration: 0.5, ease: [0.6, 0, 0.2, 1] } }}
      className="wallpaper relative flex h-full w-full cursor-pointer flex-col items-center justify-center overflow-hidden"
    >
      <div className="relative flex flex-col items-center gap-10">
        <div className="text-center">
          <div className="font-mono text-[64px] font-bold leading-none tracking-tight text-ink-0 sm:text-[88px]">
            {time}
          </div>
          <div className="mt-2 font-mono text-sm capitalize tracking-wide text-ink-2">{date}</div>
        </div>

        <div className="flex w-[280px] flex-col gap-1.5 font-mono text-[11px] text-mint/80 sm:w-[340px]">
          {BOOT_LINES.slice(0, visibleLines).map((line) => (
            <motion.div
              key={line}
              initial={{ opacity: 0, x: -6 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center gap-2"
            >
              <span className="text-ink-3">$</span>
              <span>{line}</span>
            </motion.div>
          ))}
        </div>

        <div className="h-5">
          {ready && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="font-mono text-xs tracking-wide text-ink-2"
            >
              Нажмите в любом месте, чтобы войти
              <span className="ml-0.5 inline-block w-2 animate-blink text-mint">_</span>
            </motion.p>
          )}
        </div>
      </div>
    </motion.div>
  )
}
