import { Folder, ArrowUpRight, Target, Wrench, Sparkles } from 'lucide-react'
import { PROJECTS, type ProjectItem } from '../config/site.config'
import { useWindowStore } from '../store/windowStore'

export function ProjectsWindow() {
  const openWindow = useWindowStore((s) => s.openWindow)

  return (
    <div className="flex flex-col gap-6 p-5 sm:p-7">
      <header className="flex flex-col gap-2 border-b border-glass-border pb-5">
        <span className="system-label text-mint">/проекты — 4 элемента</span>
        <h1 className="font-mono text-xl font-bold text-ink-0 sm:text-2xl">Мои проекты</h1>
        <p className="max-w-xl text-sm text-ink-2">
          Реальные задачи бизнеса и то, как они были закрыты — без воды, по фактам.
        </p>
      </header>

      <div className="flex flex-col gap-4">
        {PROJECTS.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>

      <div className="flex flex-col items-start gap-3 rounded-xl border border-dashed border-glass-border bg-white/[0.02] p-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-ink-1">Хотите похожий проект для своего бизнеса?</p>
        <button onClick={() => openWindow('contact')} className="btn-signal w-full shrink-0 sm:w-auto">
          Обсудить мой проект
          <ArrowUpRight size={15} />
        </button>
      </div>
    </div>
  )
}

function ProjectCard({ project }: { project: ProjectItem }) {
  return (
    <article className="rounded-xl border border-glass-border bg-white/[0.025] p-5 transition-colors hover:border-mint/30">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Folder size={15} className="text-mint" />
          <h2 className="font-mono text-[15px] font-semibold text-ink-0">{project.title}</h2>
        </div>
        <span className="tag-pill text-mint/90">{project.category}</span>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Field icon={Target} label="Проблема" text={project.problem} />
        <Field icon={Wrench} label="Решение" text={project.solution} />
        <Field icon={Sparkles} label="Результат" text={project.result} accent />
      </div>

      <div className="mt-4 flex flex-wrap gap-1.5 border-t border-glass-border pt-4">
        {project.stack.map((tech) => (
          <span key={tech} className="tag-pill">
            {tech}
          </span>
        ))}
      </div>
    </article>
  )
}

function Field({
  icon: Icon,
  label,
  text,
  accent,
}: {
  icon: React.ComponentType<{ size?: number; className?: string }>
  label: string
  text: string
  accent?: boolean
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <span className={`flex items-center gap-1.5 system-label ${accent ? 'text-signal' : ''}`}>
        <Icon size={12} />
        {label}
      </span>
      <p className="text-[13px] leading-relaxed text-ink-1">{text}</p>
    </div>
  )
}
