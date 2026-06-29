import { Minus, Square, X, Copy } from 'lucide-react'
import { cn } from '../../lib/utils'

interface WindowChromeProps {
  title: string
  icon: React.ComponentType<{ size?: number; className?: string; strokeWidth?: number }>
  isActive: boolean
  isMaximized: boolean
  accent: 'mint' | 'signal'
  onMinimize: () => void
  onToggleMaximize: () => void
  onClose: () => void
  onPointerDownDrag: (e: React.PointerEvent) => void
  onDoubleClick: () => void
}

export function WindowChrome({
  title,
  icon: Icon,
  isActive,
  isMaximized,
  accent,
  onMinimize,
  onToggleMaximize,
  onClose,
  onPointerDownDrag,
  onDoubleClick,
}: WindowChromeProps) {
  const accentText = accent === 'mint' ? 'text-mint' : 'text-signal'

  return (
    <div
      onPointerDown={onPointerDownDrag}
      onDoubleClick={onDoubleClick}
      className={cn(
        'flex h-10 shrink-0 cursor-grab select-none items-center justify-between gap-2 border-b px-3 active:cursor-grabbing',
        isActive ? 'border-glass-border bg-white/[0.04]' : 'border-glass-border/60 bg-white/[0.015]'
      )}
    >
      <div className="flex min-w-0 items-center gap-2">
        <Icon size={14} className={cn(isActive ? accentText : 'text-ink-3')} strokeWidth={2.25} />
        <span
          className={cn(
            'truncate font-mono text-[12px] tracking-wide',
            isActive ? 'text-ink-0' : 'text-ink-3'
          )}
        >
          {title}
        </span>
      </div>

      <div className="flex shrink-0 items-center gap-1">
        <button
          type="button"
          aria-label="Свернуть окно"
          onPointerDown={(e) => e.stopPropagation()}
          onClick={onMinimize}
          className="flex h-6 w-6 items-center justify-center rounded text-ink-2 transition-colors hover:bg-white/10 hover:text-ink-0"
        >
          <Minus size={13} strokeWidth={2.5} />
        </button>
        <button
          type="button"
          aria-label={isMaximized ? 'Восстановить окно' : 'Развернуть окно'}
          onPointerDown={(e) => e.stopPropagation()}
          onClick={onToggleMaximize}
          className="flex h-6 w-6 items-center justify-center rounded text-ink-2 transition-colors hover:bg-white/10 hover:text-ink-0"
        >
          {isMaximized ? <Copy size={11} strokeWidth={2.5} /> : <Square size={10} strokeWidth={2.5} />}
        </button>
        <button
          type="button"
          aria-label="Закрыть окно"
          onPointerDown={(e) => e.stopPropagation()}
          onClick={onClose}
          className="flex h-6 w-6 items-center justify-center rounded text-ink-2 transition-colors hover:bg-signal hover:text-base-950"
        >
          <X size={13} strokeWidth={2.5} />
        </button>
      </div>
    </div>
  )
}
