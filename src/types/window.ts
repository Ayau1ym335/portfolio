export type WindowId = 'about' | 'services' | 'projects' | 'contact'

export interface Position {
  x: number
  y: number
}

export interface Size {
  width: number
  height: number
}

export interface WindowRuntimeState {
  id: WindowId
  isOpen: boolean
  isMinimized: boolean
  isMaximized: boolean
  position: Position
  size: Size
  preMaximize: { position: Position; size: Size } | null
  zIndex: number
}

export interface WindowDefinition {
  id: WindowId
  title: string
  shortTitle: string
  icon: React.ComponentType<{ size?: number; className?: string; strokeWidth?: number }>
  defaultSize: Size
  minSize: Size
  defaultPosition: Position
  accent?: 'mint' | 'signal'
}
