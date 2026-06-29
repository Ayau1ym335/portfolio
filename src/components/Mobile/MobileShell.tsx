import { AnimatePresence } from 'framer-motion'
import { Rocket, MessageCircle } from 'lucide-react'
import { WINDOW_ORDER, WINDOW_REGISTRY } from '../../config/windows.config'
import { useWindowStore } from '../../store/windowStore'
import { buildWhatsAppLink } from '../../config/site.config'
import { useClock } from '../../hooks/useClock'
import { DesktopIcon } from '../Desktop/DesktopIcon'
import { MobilePanel } from './MobilePanel'

export function MobileShell() {
  const windows = useWindowStore((s) => s.windows)
  const openWindow = useWindowStore((s) => s.openWindow)
  const closeWindow = useWindowStore((s) => s.closeWindow)
  const { time, date } = useClock()

  const activeId = WINDOW_ORDER.find((id) => windows[id].isOpen) ?? null

  return (
    <div className="wallpaper relative flex h-full w-full flex-col overflow-hidden">
      <div className="flex shrink-0 items-center justify-between px-4 pb-2 pt-4">
        <div>
          <div className="font-mono text-lg text-ink-0">{time}</div>
          <div className="font-mono text-[11px] capitalize text-ink-3">{date}</div>
        </div>
        <span className="font-mono text-[11px] text-ink-3/70">portfolio-os · mobile</span>
      </div>

      <div className="grid flex-1 grid-cols-3 content-start gap-2 overflow-y-auto px-3 py-4">
        {WINDOW_ORDER.map((id) => {
          const def = WINDOW_REGISTRY[id]
          return <DesktopIcon key={id} label={def.shortTitle} icon={def.icon} onClick={() => openWindow(id)} />
        })}
        <DesktopIcon
          label="WhatsApp"
          icon={MessageCircle}
          external
          onClick={() =>
            window.open(buildWhatsAppLink('Здравствуйте! Хочу обсудить проект.'), '_blank', 'noopener,noreferrer')
          }
        />
      </div>

      <div className="shrink-0 border-t border-glass-border bg-base-900/80 p-3 backdrop-blur-xl">
        <button
          type="button"
          onClick={() => openWindow('contact')}
          className="btn-signal w-full"
        >
          <Rocket size={16} strokeWidth={2.25} />
          Запустить проект
        </button>
      </div>

      <AnimatePresence>
        {activeId && <MobilePanel key={activeId} id={activeId} onClose={() => closeWindow(activeId)} />}
      </AnimatePresence>
    </div>
  )
}
