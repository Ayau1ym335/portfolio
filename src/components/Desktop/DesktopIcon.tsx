import { cn } from '../../lib/utils'

interface DesktopIconProps {
  label: string
  icon: React.ComponentType<{ size?: number; className?: string; strokeWidth?: number }>
  isActive?: boolean
  onClick: () => void
  external?: boolean
}

export function DesktopIcon({ label, icon: Icon, isActive, onClick, external }: DesktopIconProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="group flex w-[84px] flex-col items-center gap-1.5 rounded-lg p-2 outline-none transition-colors hover:bg-white/[0.06] focus-visible:bg-white/[0.08]"
    >
      <span
        className={cn(
          'flex h-12 w-12 items-center justify-center rounded-xl border backdrop-blur-sm transition-all',
          isActive
            ? 'border-mint/50 bg-mint/15 text-mint shadow-glow'
            : 'border-glass-border bg-white/[0.05] text-ink-1 group-hover:border-white/20 group-hover:text-ink-0'
        )}
      >
        <Icon size={20} strokeWidth={1.75} />
      </span>
      <span className="line-clamp-2 text-center font-mono text-[11px] leading-tight text-ink-1 [text-shadow:0_1px_3px_rgba(0,0,0,0.8)] group-hover:text-ink-0">
        {label}
        {external && <span className="text-ink-3">↗</span>}
      </span>
    </button>
  )
}
