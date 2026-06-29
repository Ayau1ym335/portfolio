
export const WHATSAPP_NUMBER = '77762192011' 

/** Username без @ */
export const TELEGRAM_USERNAME = 'shitw2' 

export const CONTACT_EMAIL = 'aaulymbalginbaeva@gmail.com' 

export function buildWhatsAppLink(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}

export function buildTelegramLink(message?: string) {
  const base = `https://t.me/${TELEGRAM_USERNAME}`
  return message ? `${base}?text=${encodeURIComponent(message)}` : base
}

export interface ServiceItem {
  id: string
  title: string
  priceFrom: string
  tagline: string
  description: string
  features: string[]
  icon: 'landing' | 'card' | 'bot' | 'script'
  deliveryTime: string
  exampleLink?: string
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'landing',
    title: 'Лендинг для бизнеса',
    priceFrom: 'от 30 000 ₸',
    tagline: 'Сайт, который приводит заявки',
    description:
      'Продающая одностраничная структура: оффер → доверие → услуги → заявка. Подключаю формы, WhatsApp-кнопку и аналитику, чтобы вы видели, откуда приходят клиенты.',
    features: [
      'Дизайн под ваш бизнес, не шаблон',
      'Форма заявки + интеграция с WhatsApp',
      'Адаптация под телефоны и планшеты',
      'Подключение Google/Yandex аналитики',
    ],
    icon: 'landing',
    deliveryTime: '5–7 дней',
    exampleLink: 'https://ayau1ym335.github.io/demod/',
  },
  {
    id: 'card',
    title: 'Сайт-визитка',
    priceFrom: 'от 25 000 ₸',
    tagline: 'Для мастеров и специалистов',
    description:
      'Компактный сайт с портфолио, услугами и контактами — чтобы клиенты находили вас в поиске и сразу понимали, что вы профи, которому можно доверять.',
    features: [
      'Портфолио работ и отзывы',
      'Кнопка записи / связи в один клик',
      'Быстрая загрузка, SEO-основа',
      'Готов за несколько дней',
    ],
    icon: 'card',
    deliveryTime: '2–4 дня',
    exampleLink: 'https://ayau1ym335.github.io/teach/',
  },
  {
    id: 'bot',
    title: 'Telegram-бот',
    priceFrom: 'от 10 000 ₸',
    tagline: 'Автоматизация заявок и клиентов',
    description:
      'Бот принимает заявки, отвечает на частые вопросы, ведёт клиента по сценарию и присылает уведомления вам — пока вы заняты другим делом',
    features: [
      'Приём заявок и сбор контактов',
      'Сценарии диалога под ваш процесс',
      'Уведомления админу в реальном времени',
      'Подключение к CRM / таблице',
    ],
    icon: 'bot',
    deliveryTime: '4–8 дней',
    exampleLink: 'https://t.me/example_bot',
  },
  {
    id: 'script',
    title: 'Python-скрипт',
    priceFrom: 'от 10 000 ₸',
    tagline: 'Автоматизация рутинных задач',
    description:
      'Парсинг данных, авто-отчёты, рассылки, обработка таблиц — то, что вы сейчас делаете руками. Напишу код, который делает это сам по указанию.',
    features: [
      'Парсинг сайтов / соцсетей / прайсов',
      'Автоматические Excel / Google Sheets отчёты',
      'Запуск по расписанию (cron)',
      'Уведомления о результате в Telegram',
    ],
    icon: 'script',
    deliveryTime: '1–5 дней',
    exampleLink: 'https://github.com/example/script',
  },
]

export interface ProjectItem {
  id: string
  title: string
  category: string
  problem: string
  solution: string
  stack: string[]
  result: string
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'auto-crm',
    title: 'NMove',
    category: 'Приложение',
    problem:
      'Спортивная реабилитация не работает эффективно за пределами клиники из-за барьеров доступа к медицине, низкого комплаенса домашних тренировок и острого дефицита объективных данных у физиотерапевтов.',
    solution:
      'Мобильное приложение и носимые модули с IMU-сенсорами на базе ESP32, которые непрерывно отслеживают биомеханические метрики походки и используют ИИ для оценки рисков и определения биологического возраста ног.',
    stack: ['Python', 'Dart', 'PostgreSQL', 'C++'],
    result: 'Разработан готовый MVP, успешно прошедший валидацию через 30+ экспертных и пользовательских интервью, демонстрирующий высокую эффективность.',
  },
  {
    id: 'dental-landing',
    title: 'BilB',
    category: 'Робот',
    problem:
      'Исторические здания Астаны сносятся не из-за реальной аварийности, а из-за отсутствия объективных и доступных инструментов диагностики их состояния.',
    solution:
      'Автономный робот с многосенсорным комплексом и ИИ, который за 38 минут сканирует здание и автоматически генерирует обоснованные сценарии его адаптивного использования.',
    stack: ['C++', 'Python'],
    result: 'Система сократила время обследования на 84%, выявила скрытый тепловой мост, который эксперт пропустил, и доказала, что адаптивное использование здания предотвращает выброс 350–500 тонн CO₂.',
  },
  {
    id: 'flower-bot',
    title: 'Jude',
    category: 'Веб-приложение с ИИ(в разработке)',
    problem:
      'Проектирование индивидуальных ортезов сегодня выполняется преимущественно вручную, занимает несколько часов и требует высокой квалификации специалиста.',
    solution:
      'AI-платформа автоматически создаёт черновую 3D-модель индивидуального ортеза по 3D-скану пациента, которую специалист быстро проверяет и дорабатывает.',
    stack: ['Python', 'Next.js', 'PyTorch'],
    result: 'Время проектирования сокращается с нескольких часов до нескольких минут, что делает изготовление персонализированных ортезов быстрее и доступнее для большего числа клиник.',
  }
]

export const ABOUT_SPECS: { label: string; value: string }[] = [
  { label: 'Специализация', value: 'Web-разработка · Python-автоматизация · AI-интеграции' },
  { label: 'Подход', value: 'Каждый проект начинается с понимания задачи бизнеса. Цель - создать решение, которое экономит время или помогает получать больше заявок.' },
  { label: 'Стек', value: 'Next.js, React, TypeScript, Tailwind CSS, Python, Node.js, PostgreSQL, Telegram API' },
  { label: 'Формат работы', value: 'От идеи до запуска — дизайн, разработка, интеграции' },
  { label: 'География', value: 'Удалённо, с клиентами из Казахстана и СНГ' },
  { label: 'Статус', value: 'Открыт для новых проектов' },
]
