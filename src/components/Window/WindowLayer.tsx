import { AnimatePresence } from 'framer-motion'
import { useWindowStore } from '../../store/windowStore'
import { WINDOW_ORDER } from '../../config/windows.config'
import { Window } from './Window'

export function WindowLayer() {
  const windows = useWindowStore((s) => s.windows)
  const openIds = WINDOW_ORDER.filter((id) => windows[id].isOpen)

  return (
    <AnimatePresence>
      {openIds.map((id) => (
        <Window key={id} id={id} />
      ))}
    </AnimatePresence>
  )
}
