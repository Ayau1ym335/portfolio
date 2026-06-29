import { cn } from '../../lib/utils'
import type { WindowRuntimeState } from '../../types/window'
import { WINDOW_REGISTRY } from '../../config/windows.config'

interface TaskbarItemProps {
  runtime: WindowRuntimeState
  isActive: boolean
  onClick: () => void
}

export function TaskbarItem({ runtime, isActive, onClick }: TaskbarItemProps) {
  const def = WINDOW_REGISTRY[runtime.id]
  const Icon = def.icon

  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={isActive}
      className={cn(
        'relative flex h-9 items-center gap-2 rounded-lg border px-3 font-mono text-[12px] transition-colors',
        isActive
          ? 'border-glass-border bg-white/[0.08] text-ink-0'
          : 'border-transparent text-ink-2 hover:bg-white/[0.05] hover:text-ink-1',
        runtime.isMinimized && 'opacity-60'
      )}
    >
      <Icon size={14} className={isActive ? 'text-mint' : ''} />
      <span className="hidden sm:inline">{def.shortTitle}</span>
      {isActive && (
        <span className="absolute -bottom-[5px] left-1/2 h-[3px] w-4 -translate-x-1/2 rounded-full bg-mint" />
      )}
    </button>
  )
}
