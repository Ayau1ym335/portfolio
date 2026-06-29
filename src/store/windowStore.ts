import { create } from 'zustand'
import type { Position, Size, WindowId, WindowRuntimeState } from '../types/window'
import { WINDOW_REGISTRY, WINDOW_ORDER } from '../config/windows.config'

interface WindowStore {
  windows: Record<WindowId, WindowRuntimeState>
  activeWindowId: WindowId | null
  highestZ: number

  openWindow: (id: WindowId) => void
  closeWindow: (id: WindowId) => void
  toggleWindow: (id: WindowId) => void
  minimizeWindow: (id: WindowId) => void
  toggleMaximize: (id: WindowId) => void
  focusWindow: (id: WindowId) => void
  updatePosition: (id: WindowId, position: Position) => void
  updateSize: (id: WindowId, size: Size) => void
  closeAll: () => void
}

function buildInitialState(): Record<WindowId, WindowRuntimeState> {
  const state = {} as Record<WindowId, WindowRuntimeState>
  WINDOW_ORDER.forEach((id, index) => {
    const def = WINDOW_REGISTRY[id]
    state[id] = {
      id,
      isOpen: false,
      isMinimized: false,
      isMaximized: false,
      position: def.defaultPosition,
      size: def.defaultSize,
      preMaximize: null,
      zIndex: index,
    }
  })
  return state
}

export const useWindowStore = create<WindowStore>((set, get) => ({
  windows: buildInitialState(),
  activeWindowId: null,
  highestZ: 10,

  openWindow: (id) => {
    const nextZ = get().highestZ + 1
    set((state) => ({
      windows: {
        ...state.windows,
        [id]: {
          ...state.windows[id],
          isOpen: true,
          isMinimized: false,
          zIndex: nextZ,
        },
      },
      activeWindowId: id,
      highestZ: nextZ,
    }))
  },

  closeWindow: (id) => {
    set((state) => ({
      windows: {
        ...state.windows,
        [id]: { ...state.windows[id], isOpen: false, isMinimized: false },
      },
      activeWindowId: state.activeWindowId === id ? null : state.activeWindowId,
    }))
  },

  toggleWindow: (id) => {
    const w = get().windows[id]
    if (!w.isOpen || w.isMinimized) {
      get().openWindow(id)
    } else if (get().activeWindowId === id) {
      get().minimizeWindow(id)
    } else {
      get().focusWindow(id)
    }
  },

  minimizeWindow: (id) => {
    set((state) => ({
      windows: {
        ...state.windows,
        [id]: { ...state.windows[id], isMinimized: true },
      },
      activeWindowId: state.activeWindowId === id ? null : state.activeWindowId,
    }))
  },

  toggleMaximize: (id) => {
    set((state) => {
      const w = state.windows[id]
      if (w.isMaximized && w.preMaximize) {
        return {
          windows: {
            ...state.windows,
            [id]: {
              ...w,
              isMaximized: false,
              position: w.preMaximize.position,
              size: w.preMaximize.size,
              preMaximize: null,
            },
          },
        }
      }
      return {
        windows: {
          ...state.windows,
          [id]: {
            ...w,
            isMaximized: true,
            preMaximize: { position: w.position, size: w.size },
          },
        },
      }
    })
  },

  focusWindow: (id) => {
    const state = get()
    if (state.activeWindowId === id && state.windows[id].zIndex === state.highestZ) return
    const nextZ = state.highestZ + 1
    set((s) => ({
      windows: {
        ...s.windows,
        [id]: { ...s.windows[id], zIndex: nextZ, isMinimized: false },
      },
      activeWindowId: id,
      highestZ: nextZ,
    }))
  },

  updatePosition: (id, position) => {
    set((state) => ({
      windows: { ...state.windows, [id]: { ...state.windows[id], position } },
    }))
  },

  updateSize: (id, size) => {
    set((state) => ({
      windows: { ...state.windows, [id]: { ...state.windows[id], size } },
    }))
  },

  closeAll: () => {
    set((state) => {
      const windows = { ...state.windows }
      WINDOW_ORDER.forEach((id) => {
        windows[id] = { ...windows[id], isOpen: false, isMinimized: false }
      })
      return { windows, activeWindowId: null }
    })
  },
}))
