import { Rocket, Wifi, Volume2 } from 'lucide-react'
import { useWindowStore } from '../../store/windowStore'
import { WINDOW_ORDER } from '../../config/windows.config'
import { useClock } from '../../hooks/useClock'
import { TaskbarItem } from './TaskbarItem'

export function Taskbar() {
  const windows = useWindowStore((s) => s.windows)
  const activeWindowId = useWindowStore((s) => s.activeWindowId)
  const toggleWindow = useWindowStore((s) => s.toggleWindow)
  const openWindow = useWindowStore((s) => s.openWindow)
  const { time, date } = useClock()

  const openIds = WINDOW_ORDER.filter((id) => windows[id].isOpen)

  return (
    <div className="relative z-[999] flex h-14 shrink-0 items-center gap-3 border-t border-glass-border bg-base-900/80 px-3 shadow-dock backdrop-blur-xl">
      <button
        type="button"
        onClick={() => openWindow('contact')}
        className="flex h-10 shrink-0 items-center gap-2 rounded-lg bg-signal px-4 font-mono text-[12px] font-semibold text-base-950 shadow-[0_6px_24px_-6px_rgba(255,106,61,0.55)] transition-transform hover:bg-signal-dim active:scale-95"
      >
        <Rocket size={15} strokeWidth={2.25} />
        <span className="hidden sm:inline">Запустить проект</span>
      </button>

      <div className="h-7 w-px shrink-0 bg-glass-border" />

      <div className="flex min-w-0 flex-1 items-center gap-1.5 overflow-x-auto">
        {openIds.length === 0 ? (
          <span className="font-mono text-[12px] text-ink-3">Нет открытых окон</span>
        ) : (
          openIds.map((id) => (
            <TaskbarItem
              key={id}
              runtime={windows[id]}
              isActive={activeWindowId === id}
              onClick={() => toggleWindow(id)}
            />
          ))
        )}
      </div>

      <div className="hidden shrink-0 items-center gap-2.5 text-ink-3 sm:flex">
        <Wifi size={14} />
        <Volume2 size={14} />
      </div>

      <div className="flex shrink-0 flex-col items-end border-l border-glass-border pl-3 font-mono leading-tight">
        <span className="text-[13px] text-ink-0">{time}</span>
        <span className="text-[10px] capitalize text-ink-3">{date}</span>
      </div>
    </div>
  )
}
