import { useState } from 'react'
import { Send, MessageCircle, Phone } from 'lucide-react'
import { buildWhatsAppLink, buildTelegramLink, WHATSAPP_NUMBER } from '../config/site.config'

const BUSINESS_TYPES = [
  'Лендинг / сайт',
  'Сайт-визитка',
  'Telegram-бот',
  'Python-автоматизация',
  'Другое',
]

export function ContactWindow() {
  const [name, setName] = useState('')
  const [businessType, setBusinessType] = useState(BUSINESS_TYPES[0])
  const [task, setTask] = useState('')
  const [sent, setSent] = useState(false)

  const isValid = name.trim().length > 1 && task.trim().length > 3

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!isValid) return
    const message = [
      'Здравствуйте! Хочу обсудить проект.',
      `Имя: ${name.trim()}`,
      `Тип: ${businessType}`,
      `Задача: ${task.trim()}`,
    ].join('\n')
    window.open(buildWhatsAppLink(message), '_blank', 'noopener,noreferrer')
    setSent(true)
  }

  return (
    <div className="flex flex-col gap-6 p-5 sm:p-7">
      <header className="flex flex-col gap-2 border-b border-glass-border pb-5">
        <span className="system-label text-signal">contact — новое сообщение</span>
        <h1 className="font-mono text-xl font-bold text-ink-0">Опишите задачу</h1>
        <p className="text-sm text-ink-2">Отвечаю обычно в течение 1 часа в рабочее время.</p>
      </header>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <Field label="Ваше имя">
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Например, Айдар"
            className="field-input"
            required
          />
        </Field>

        <Field label="Тип бизнеса / проекта">
          <select
            value={businessType}
            onChange={(e) => setBusinessType(e.target.value)}
            className="field-input appearance-none"
          >
            {BUSINESS_TYPES.map((type) => (
              <option key={type} value={type} className="bg-base-800">
                {type}
              </option>
            ))}
          </select>
        </Field>

        <Field label="Какую задачу нужно решить">
          <textarea
            value={task}
            onChange={(e) => setTask(e.target.value)}
            placeholder="Например: нужен сайт с заявками для салона красоты"
            rows={4}
            className="field-input resize-none"
            required
          />
        </Field>

        <button type="submit" disabled={!isValid} className="btn-signal w-full disabled:cursor-not-allowed disabled:opacity-40">
          <Send size={15} />
          Отправить в WhatsApp
        </button>

        {sent && (
          <p className="text-center text-[12px] text-mint">
            Открыли WhatsApp с вашим сообщением — осталось нажать «отправить» там.
          </p>
        )}
      </form>

      <div className="flex flex-col gap-2 border-t border-glass-border pt-5">
        <span className="system-label">или напрямую</span>
        <div className="flex flex-col gap-2 sm:flex-row">
          <a
            href={buildWhatsAppLink('Здравствуйте! Хочу обсудить проект.')}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost w-full"
          >
            <MessageCircle size={15} className="text-mint" />
            WhatsApp
          </a>
          <a href={buildTelegramLink()} target="_blank" rel="noopener noreferrer" className="btn-ghost w-full">
            <Send size={15} className="text-mint" />
            Telegram
          </a>
        </div>
        <a href={`tel:+${WHATSAPP_NUMBER}`} className="flex items-center gap-1.5 pt-1 text-[12px] text-ink-3 hover:text-ink-1">
          <Phone size={12} />+{WHATSAPP_NUMBER}
        </a>
      </div>
    </div>
  )
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="system-label">{label}</span>
      {children}
    </label>
  )
}
