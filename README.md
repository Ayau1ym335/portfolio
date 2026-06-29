# Portfolio OS

Интерактивное портфолио в виде рабочего стола операционной системы. Каждый раздел сайта (Обо мне, Услуги, Проекты, Контакты) — это окно, которое можно открывать, перетаскивать, сворачивать, разворачивать и закрывать, как в настоящей ОС. Цель сайта — не просто показать портфолио, а **конвертировать посетителя в заявку** (заказ сайта/бота/автоматизации) через WhatsApp.

**Стек:** React 19 + TypeScript, Vite, Tailwind CSS, Framer Motion, Zustand.

---

## 1. Быстрый старт

```bash
npm install
npm run dev
```

Открыть `http://localhost:5173`.

Команды:

| Команда            | Назначение                                             |
| ------------------ | ------------------------------------------------------- |
| `npm run dev`     | Локальная разработка с hot-reload                       |
| `npm run build`   | Production-сборка в `dist/` (включает проверку типов)   |
| `npm run preview` | Локальный предпросмотр production-сборки                |
| `npm run lint`    | Проверка кода ESLint                                     |

Проект уже собирается и проходит линт без ошибок (`npm run build` проверен перед сдачей).

---

## 2. Что обязательно поменять перед запуском в продакшн

Все бизнес-данные вынесены в один файл — **`src/config/site.config.ts`**:

- `WHATSAPP_NUMBER` — номер WhatsApp в международном формате без `+` (например `77071234567`).
- `TELEGRAM_USERNAME` — username в Telegram без `@`.
- `CONTACT_EMAIL` — email (на будущее, сейчас используется как опциональный).
- `SERVICES` — 4 карточки услуг (цены, описания, фичи).
- `PROJECTS` — кейсы в формате Problem / Solution / Stack / Result.
- `ABOUT_SPECS` — строки в окне «Обо мне».

Ничего больше менять не нужно — все компоненты читают данные из этого файла.

---

## 3. Архитектура проекта

```
src/
├── store/
│   └── windowStore.ts        # Zustand: ядро Window Manager (open/close/minimize/maximize/focus/drag/resize)
├── types/
│   └── window.ts              # Типы WindowId, WindowRuntimeState, WindowDefinition
├── config/
│   ├── windows.config.tsx     # Реестр окон: id → заголовок, иконка, размер/позиция по умолчанию
│   └── site.config.ts         # Бизнес-данные: услуги, проекты, контакты, WhatsApp/Telegram
├── components/
│   ├── Desktop/
│   │   ├── Desktop.tsx                # Обои + сетка иконок + workspace для окон
│   │   ├── DesktopIcon.tsx            # Одна иконка рабочего стола
│   │   └── DesktopBoundsContext.tsx   # Контекст с живыми размерами workspace (для drag/maximize)
│   ├── Window/
│   │   ├── Window.tsx          # Ядро движка: drag, resize, maximize, focus (z-index), анимации
│   │   ├── WindowChrome.tsx    # Заголовок окна + кнопки свернуть/развернуть/закрыть
│   │   └── WindowLayer.tsx     # Рендерит все открытые окна через AnimatePresence
│   ├── Taskbar/
│   │   ├── Taskbar.tsx         # Нижняя панель: CTA "Запустить проект", список окон, часы
│   │   └── TaskbarItem.tsx     # Один пункт в таскбаре
│   ├── LockScreen/
│   │   └── LockScreen.tsx      # Экран загрузки/блокировки — фирменный вход в сайт
│   └── Mobile/
│       ├── MobileShell.tsx     # Упрощённый UI для мобильных: сетка иконок + нижняя CTA
│       └── MobilePanel.tsx     # Полноэкранная панель вместо draggable-окна
├── windows/
│   ├── AboutWindow.tsx         # Контент окна "Обо мне" (в стиле system info)
│   ├── ServicesWindow.tsx      # Контент окна "Услуги" — главное продающее окно
│   ├── ProjectsWindow.tsx      # Контент окна "Проекты" — кейсы
│   ├── ContactWindow.tsx       # Контент окна "Контакты" — форма заявки
│   └── contentMap.ts           # WindowId → React-компонент (общий для десктопа и мобилки)
├── hooks/
│   ├── useIsMobile.ts          # Определение мобильного вьюпорта (брейкпоинт 820px)
│   └── useClock.ts             # Живые часы для таскбара и lock screen
├── lib/
│   └── utils.ts                # cn() — clsx + tailwind-merge
├── App.tsx                     # Оркестрация: LockScreen → Desktop+Taskbar (десктоп) / MobileShell
└── main.tsx                    # Точка входа
```

### Как работает Window Manager (Zustand store)

`src/store/windowStore.ts` хранит для каждого окна: `isOpen`, `isMinimized`, `isMaximized`, `position`, `size`, `zIndex`. Публичные действия:

- `openWindow(id)` — открыть окно и вывести его на передний план.
- `closeWindow(id)` — закрыть (с анимацией исчезновения через `AnimatePresence`).
- `minimizeWindow(id)` / `toggleMaximize(id)` — свернуть / развернуть на весь рабочий стол.
- `focusWindow(id)` — поднять z-index и пометить окно активным (вызывается при любом клике по окну).
- `updatePosition` / `updateSize` — фиксируют итоговые координаты/размер после drag/resize.

Любой компонент в приложении может открыть нужное окно одной строкой:

```ts
const openWindow = useWindowStore((s) => s.openWindow)
openWindow('contact')
```

Это используется как раз для воронки продаж — например, кнопка «Обсудить мой проект» в конце окна "Проекты" открывает окно "Контакты".

### Drag / Resize / Maximize — технические детали

Окно — это **два вложенных `motion.div`**:

1. **Внешний** — отвечает только за позицию и размер (`style={{ x, y, width, height }}` через `useMotionValue`). Драг и resize двигают именно эти значения напрямую через `pointermove`/`pointerup`, без конфликтов с Framer Motion `animate`.
2. **Внутренний** — отвечает только за анимацию открытия/закрытия/сворачивания (`opacity`, `scale`, `transform-origin: bottom` при сворачивании — окно "стягивается" к таскбару).

Это разделение принципиально: если использовать один и тот же `motion.div` и для позиции, и для анимации с одинаковым ключом (`x`/`y`), Framer Motion начинает "бороться" сам с собой за контроль над значением.

---

## 4. Mobile fallback

На вьюпортах уже `820px` (`useIsMobile`) рендерится `MobileShell` вместо `Desktop` + `Taskbar`:

- Drag/resize/несколько окон одновременно — не нужны на телефоне, поэтому вместо них простая сетка иконок 3×N.
- Тап по иконке открывает `MobilePanel` — полноэкранную карточку с тем же контентом (тем же компонентом `windows/*`, что и на десктопе — дублирования контента нет).
- Внизу всегда закреплена CTA-кнопка «Запустить проект».
- Используется тот же Zustand store (поле `isOpen`), поэтому кнопки внутри контента (например, «Обсудить мой проект» в окне "Проекты") работают одинаково в обеих версиях.

---

## 5. Деплой на Vercel

1. Залейте проект в GitHub/GitLab.
2. На [vercel.com](https://vercel.com) → **Add New Project** → выберите репозиторий.
3. Vercel автоматически определит фреймворк **Vite** — менять настройки сборки не нужно (`npm run build`, output `dist`).
4. Нажмите **Deploy**.

Либо через CLI:

```bash
npm i -g vercel
vercel
```

---

## 6. Чек-лист перед публикацией

- [ ] Заменить `WHATSAPP_NUMBER` и `TELEGRAM_USERNAME` в `src/config/site.config.ts` на реальные.
- [ ] Проверить/обновить тексты услуг и кейсов под актуальное портфолио.
- [ ] Заменить `og:title`/`og:description`/`description` в `index.html`, если нужно другое позиционирование.
- [ ] При желании — добавить превью-картинку для соцсетей (`og:image`).
- [ ] Прогнать `npm run build` перед деплоем, чтобы убедиться, что сборка чистая.
