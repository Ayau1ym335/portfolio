import { useEffect, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import { useIsMobile } from './hooks/useIsMobile'
import { useWindowStore } from './store/windowStore'
import { LockScreen } from './components/LockScreen/LockScreen'
import { Desktop } from './components/Desktop/Desktop'
import { Taskbar } from './components/Taskbar/Taskbar'
import { MobileShell } from './components/Mobile/MobileShell'

export default function App() {
  const [booted, setBooted] = useState(false)
  const isMobile = useIsMobile()
  const activeWindowId = useWindowStore((s) => s.activeWindowId)
  const minimizeWindow = useWindowStore((s) => s.minimizeWindow)

  // Escape minimizes the focused window — a small, expected OS affordance.
  useEffect(() => {
    if (!booted || isMobile) return
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape' && activeWindowId) minimizeWindow(activeWindowId)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [booted, isMobile, activeWindowId, minimizeWindow])

  return (
    <div className="h-screen w-screen overflow-hidden bg-base-950">
      <AnimatePresence mode="wait">
        {!booted ? (
          <LockScreen key="lock" onUnlock={() => setBooted(true)} />
        ) : isMobile ? (
          <div key="mobile" className="h-full w-full">
            <MobileShell />
          </div>
        ) : (
          <div key="desktop" className="flex h-full w-full flex-col">
            <div className="min-h-0 flex-1">
              <Desktop />
            </div>
            <Taskbar />
          </div>
        )}
      </AnimatePresence>
    </div>
  )
}
