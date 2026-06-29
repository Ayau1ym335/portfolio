import { motion } from 'framer-motion'
import { ChevronLeft } from 'lucide-react'
import type { WindowId } from '../../types/window'
import { WINDOW_REGISTRY } from '../../config/windows.config'
import { CONTENT_MAP } from '../../windows/contentMap'

interface MobilePanelProps {
  id: WindowId
  onClose: () => void
}

export function MobilePanel({ id, onClose }: MobilePanelProps) {
  const def = WINDOW_REGISTRY[id]
  const Icon = def.icon
  const Content = CONTENT_MAP[id]

  return (
    <motion.div
      initial={{ y: '100%' }}
      animate={{ y: 0 }}
      exit={{ y: '100%' }}
      transition={{ type: 'spring', stiffness: 300, damping: 32 }}
      className="absolute inset-0 z-50 flex flex-col bg-base-950"
    >
      <div className="flex h-14 shrink-0 items-center gap-2 border-b border-glass-border bg-base-900/80 px-3 backdrop-blur-xl">
        <button
          type="button"
          onClick={onClose}
          aria-label="Назад на рабочий стол"
          className="flex h-9 w-9 items-center justify-center rounded-lg text-ink-1 active:bg-white/10"
        >
          <ChevronLeft size={20} />
        </button>
        <Icon size={15} className="text-mint" />
        <span className="font-mono text-[13px] text-ink-0">{def.shortTitle}</span>
      </div>
      <div className="min-h-0 flex-1 overflow-y-auto">
        <Content />
      </div>
    </motion.div>
  )
}
