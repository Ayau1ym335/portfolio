import { User, Briefcase, FolderKanban, Mail } from 'lucide-react'
import type { WindowDefinition, WindowId } from '../types/window'

export const WINDOW_ORDER: WindowId[] = ['about', 'services', 'projects', 'contact']

export const WINDOW_REGISTRY: Record<WindowId, WindowDefinition> = {
  about: {
    id: 'about',
    title: 'Обо мне — Свойства системы',
    shortTitle: 'Обо мне',
    icon: User,
    defaultSize: { width: 560, height: 560 },
    minSize: { width: 360, height: 420 },
    defaultPosition: { x: 90, y: 70 },
    accent: 'mint',
  },
  services: {
    id: 'services',
    title: 'Услуги.exe',
    shortTitle: 'Услуги',
    icon: Briefcase,
    defaultSize: { width: 880, height: 620 },
    minSize: { width: 420, height: 460 },
    defaultPosition: { x: 150, y: 56 },
    accent: 'signal',
  },
  projects: {
    id: 'projects',
    title: 'Проекты — Проводник',
    shortTitle: 'Проекты',
    icon: FolderKanban,
    defaultSize: { width: 760, height: 600 },
    minSize: { width: 400, height: 440 },
    defaultPosition: { x: 210, y: 90 },
    accent: 'mint',
  },
  contact: {
    id: 'contact',
    title: 'Новое сообщение — Контакты',
    shortTitle: 'Контакты',
    icon: Mail,
    defaultSize: { width: 480, height: 620 },
    minSize: { width: 360, height: 480 },
    defaultPosition: { x: 270, y: 64 },
    accent: 'signal',
  },
}
