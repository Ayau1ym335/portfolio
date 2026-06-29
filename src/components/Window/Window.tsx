import { useEffect, useRef } from 'react'
import { motion, useMotionValue, animate as animateValue } from 'framer-motion'
import type { WindowId } from '../../types/window'
import { WINDOW_REGISTRY } from '../../config/windows.config'
import { useWindowStore } from '../../store/windowStore'
import { useDesktopBounds } from '../Desktop/DesktopBoundsContext'
import { WindowChrome } from './WindowChrome'
import { CONTENT_MAP } from '../../windows/contentMap'

const SPRING = { type: 'spring', stiffness: 340, damping: 32, mass: 0.9 } as const
const TASKBAR_OFFSET = 16 // small breathing margin when maximized

interface WindowProps {
  id: WindowId
}

export function Window({ id }: WindowProps) {
  const def = WINDOW_REGISTRY[id]
  const runtime = useWindowStore((s) => s.windows[id])
  const activeWindowId = useWindowStore((s) => s.activeWindowId)
  const focusWindow = useWindowStore((s) => s.focusWindow)
  const closeWindow = useWindowStore((s) => s.closeWindow)
  const minimizeWindow = useWindowStore((s) => s.minimizeWindow)
  const toggleMaximize = useWindowStore((s) => s.toggleMaximize)
  const updatePosition = useWindowStore((s) => s.updatePosition)
  const updateSize = useWindowStore((s) => s.updateSize)

  const bounds = useDesktopBounds()
  const isActive = activeWindowId === id
  const Content = CONTENT_MAP[id]
  const Icon = def.icon

  const x = useMotionValue(runtime.position.x)
  const y = useMotionValue(runtime.position.y)
  const width = useMotionValue(runtime.size.width)
  const height = useMotionValue(runtime.size.height)

  const hasMountedRef = useRef(false)
  const dragState = useRef<{ startX: number; startY: number; originX: number; originY: number } | null>(null)
  const resizeState = useRef<{ startX: number; startY: number; originW: number; originH: number } | null>(null)

  // Sync motion values whenever maximize state (or its restore target) changes.
  useEffect(() => {
    const instant = !hasMountedRef.current
    hasMountedRef.current = true

    if (runtime.isMaximized) {
      const targets = {
        x: TASKBAR_OFFSET / 2,
        y: TASKBAR_OFFSET / 2,
        width: Math.max(def.minSize.width, bounds.width - TASKBAR_OFFSET),
        height: Math.max(def.minSize.height, bounds.height - TASKBAR_OFFSET),
      }
      if (instant) {
        x.set(targets.x)
        y.set(targets.y)
        width.set(targets.width)
        height.set(targets.height)
      } else {
        animateValue(x, targets.x, SPRING)
        animateValue(y, targets.y, SPRING)
        animateValue(width, targets.width, SPRING)
        animateValue(height, targets.height, SPRING)
      }
    } else {
      if (instant) {
        x.set(runtime.position.x)
        y.set(runtime.position.y)
        width.set(runtime.size.width)
        height.set(runtime.size.height)
      } else {
        animateValue(x, runtime.position.x, SPRING)
        animateValue(y, runtime.position.y, SPRING)
        animateValue(width, runtime.size.width, SPRING)
        animateValue(height, runtime.size.height, SPRING)
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [runtime.isMaximized, bounds.width, bounds.height])

  function handleHeaderPointerDown(e: React.PointerEvent) {
    focusWindow(id)
    if (runtime.isMaximized) return
    if ((e.target as HTMLElement).closest('button')) return

    ;(e.target as HTMLElement).setPointerCapture?.(e.pointerId)
    dragState.current = {
      startX: e.clientX,
      startY: e.clientY,
      originX: x.get(),
      originY: y.get(),
    }

    function onMove(ev: PointerEvent) {
      if (!dragState.current) return
      const { startX, startY, originX, originY } = dragState.current
      const w = width.get()
      const minVisible = 120
      const nextX = clamp(originX + (ev.clientX - startX), -(w - minVisible), bounds.width - minVisible)
      const nextY = clamp(originY + (ev.clientY - startY), 0, Math.max(0, bounds.height - 40))
      x.set(nextX)
      y.set(nextY)
    }

    function onUp() {
      dragState.current = null
      updatePosition(id, { x: x.get(), y: y.get() })
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerup', onUp)
    }

    window.addEventListener('pointermove', onMove)
    window.addEventListener('pointerup', onUp)
  }

  function handleResizePointerDown(e: React.PointerEvent) {
    e.stopPropagation()
    focusWindow(id)
    resizeState.current = {
      startX: e.clientX,
      startY: e.clientY,
      originW: width.get(),
      originH: height.get(),
    }

    function onMove(ev: PointerEvent) {
      if (!resizeState.current) return
      const { startX, startY, originW, originH } = resizeState.current
      const maxW = bounds.width - x.get() - 8
      const maxH = bounds.height - y.get() - 8
      const nextW = clamp(originW + (ev.clientX - startX), def.minSize.width, Math.max(def.minSize.width, maxW))
      const nextH = clamp(originH + (ev.clientY - startY), def.minSize.height, Math.max(def.minSize.height, maxH))
      width.set(nextW)
      height.set(nextH)
    }

    function onUp() {
      resizeState.current = null
      updateSize(id, { width: width.get(), height: height.get() })
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerup', onUp)
    }

    window.addEventListener('pointermove', onMove)
    window.addEventListener('pointerup', onUp)
  }

  return (
    <motion.div
      role="dialog"
      aria-label={def.title}
      onPointerDownCapture={() => focusWindow(id)}
      exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.15, ease: 'easeIn' } }}
      style={{ x, y, width, height, zIndex: runtime.zIndex }}
      className={`absolute left-0 top-0 ${runtime.isMinimized ? 'pointer-events-none' : ''}`}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.92 }}
        animate={
          runtime.isMinimized
            ? { opacity: 0, scale: 0.35, transition: { duration: 0.26, ease: 'easeIn' } }
            : { opacity: 1, scale: 1, transition: { duration: 0.22, ease: [0.16, 1, 0.3, 1] } }
        }
        style={{ transformOrigin: 'center bottom' }}
        className={`flex h-full w-full flex-col overflow-hidden rounded-xl glass-panel ${
          isActive ? 'shadow-window-active' : 'shadow-window'
        }`}
      >
        <WindowChrome
          title={def.title}
          icon={Icon}
          isActive={isActive}
          isMaximized={runtime.isMaximized}
          accent={def.accent ?? 'mint'}
          onMinimize={() => minimizeWindow(id)}
          onToggleMaximize={() => toggleMaximize(id)}
          onClose={() => closeWindow(id)}
          onPointerDownDrag={handleHeaderPointerDown}
          onDoubleClick={() => toggleMaximize(id)}
        />

        <div className="min-h-0 flex-1 overflow-y-auto bg-base-900/40">
          <Content />
        </div>
      </motion.div>

      {!runtime.isMaximized && !runtime.isMinimized && (
        <div
          onPointerDown={handleResizePointerDown}
          className="absolute bottom-0 right-0 h-4 w-4 cursor-nwse-resize"
          aria-hidden
        >
          <svg viewBox="0 0 16 16" className="h-full w-full opacity-30">
            <path d="M14 2 L2 14 M14 8 L8 14" stroke="currentColor" strokeWidth="1.4" className="text-ink-1" />
          </svg>
        </div>
      )}
    </motion.div>
  )
}

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max)
}
