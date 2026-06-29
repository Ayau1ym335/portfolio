import type { WindowId } from '../types/window'
import { AboutWindow } from './AboutWindow'
import { ServicesWindow } from './ServicesWindow'
import { ProjectsWindow } from './ProjectsWindow'
import { ContactWindow } from './ContactWindow'

export const CONTENT_MAP: Record<WindowId, React.ComponentType> = {
  about: AboutWindow,
  services: ServicesWindow,
  projects: ProjectsWindow,
  contact: ContactWindow,
}
