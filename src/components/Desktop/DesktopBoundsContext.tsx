import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react'

interface Bounds {
  width: number
  height: number
}

const DesktopBoundsContext = createContext<Bounds>({ width: 1280, height: 800 })

// eslint-disable-next-line react-refresh/only-export-components
export function useDesktopBounds() {
  return useContext(DesktopBoundsContext)
}

export function DesktopBoundsProvider({ children }: { children: (ref: React.RefObject<HTMLDivElement>) => ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  const [bounds, setBounds] = useState<Bounds>({ width: 1280, height: 800 })

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new ResizeObserver((entries) => {
      const entry = entries[0]
      if (!entry) return
      const { width, height } = entry.contentRect
      setBounds({ width, height })
    })
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return <DesktopBoundsContext.Provider value={bounds}>{children(ref as React.RefObject<HTMLDivElement>)}</DesktopBoundsContext.Provider>
}
