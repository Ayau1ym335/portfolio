import { TerminalSquare, ArrowUpRight } from 'lucide-react'
import { ABOUT_SPECS } from '../config/site.config'
import { useWindowStore } from '../store/windowStore'

export function AboutWindow() {
  const openWindow = useWindowStore((s) => s.openWindow)

  return (
    <div className="flex flex-col gap-6 p-5 sm:p-7">
      <div className="flex items-center gap-4 border-b border-glass-border pb-5">
        <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl border border-mint/30 bg-mint/10 text-mint">
          <TerminalSquare size={28} strokeWidth={1.75} />
        </div>
        <div className="min-w-0">
          <h1 className="font-mono text-lg font-bold text-ink-0 sm:text-xl">Аяулым Балгинбаева</h1>
          <div className="mt-1.5 flex items-center gap-1.5">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-pulseSoft rounded-full bg-mint" />
            </span>
            <span className="font-mono text-[12px] text-mint">Full-Stack Developer | AI Automation | Web Development</span>
          </div>
        </div>
      </div>

      <p className="text-sm leading-relaxed text-ink-1">
        Разрабатываю сайты, автоматизацию и AI-инструменты, которые помогают бизнесу привлекать клиентов, сокращать ручную работу и упрощать внутренние процессы.
      </p>

      <div className="rounded-xl border border-glass-border bg-white/[0.02] p-1">
        <div className="flex items-center gap-2 border-b border-glass-border px-3 py-2">
          <span className="system-label text-mint">system_info.json</span>
        </div>
        <dl className="divide-y divide-glass-border/60">
          {ABOUT_SPECS.map((spec) => (
            <div key={spec.label} className="flex flex-col gap-1 px-3 py-2.5 sm:flex-row sm:items-baseline sm:gap-4">
              <dt className="w-full shrink-0 font-mono text-[11px] uppercase tracking-wide text-ink-3 sm:w-36">
                {spec.label}
              </dt>
              <dd className="text-[13px] text-ink-1">{spec.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <button onClick={() => openWindow('services')} className="btn-ghost w-full">
          Смотреть услуги
        </button>
        <button onClick={() => openWindow('contact')} className="btn-signal w-full">
          Обсудить задачу
          <ArrowUpRight size={15} />
        </button>
      </div>
    </div>
  )
}
