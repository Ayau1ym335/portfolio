import { Trash2, MessageCircle } from 'lucide-react'
import { WINDOW_ORDER, WINDOW_REGISTRY } from '../../config/windows.config'
import { useWindowStore } from '../../store/windowStore'
import { buildWhatsAppLink } from '../../config/site.config'
import { DesktopIcon } from './DesktopIcon'
import { DesktopBoundsProvider } from './DesktopBoundsContext'
import { WindowLayer } from '../Window/WindowLayer'

export function Desktop() {
  const windows = useWindowStore((s) => s.windows)
  const activeWindowId = useWindowStore((s) => s.activeWindowId)
  const toggleWindow = useWindowStore((s) => s.toggleWindow)

  return (
    <div className="relative h-full w-full overflow-hidden">
      <DesktopBoundsProvider>
        {(ref) => (
          <div ref={ref} className="wallpaper relative h-full w-full overflow-hidden">
            <span className="pointer-events-none absolute right-4 top-3 font-mono text-[11px] tracking-wide text-ink-3/70">
              portfolio-os v1.0
            </span>

            <div className="relative flex flex-col gap-1 p-4">
              {WINDOW_ORDER.map((id) => {
                const def = WINDOW_REGISTRY[id]
                const isOpenOrActive = windows[id].isOpen && activeWindowId === id
                return (
                  <DesktopIcon
                    key={id}
                    label={def.shortTitle}
                    icon={def.icon}
                    isActive={isOpenOrActive}
                    onClick={() => toggleWindow(id)}
                  />
                )
              })}

              <DesktopIcon
                label="WhatsApp"
                icon={MessageCircle}
                external
                onClick={() =>
                  window.open(
                    buildWhatsAppLink('Здравствуйте! Хочу обсудить проект.'),
                    '_blank',
                    'noopener,noreferrer'
                  )
                }
              />

              <DesktopIcon label="Корзина" icon={Trash2} onClick={() => undefined} />
            </div>

            <WindowLayer />
          </div>
        )}
      </DesktopBoundsProvider>
    </div>
  )
}
