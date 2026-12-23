import { useEffect, useRef } from 'react'
import { motionPreference } from './motionPreference'

// One observer and at most one scheduled pointer update per directory.
export default function useServiceObjects() {
  const directory = useRef(null)
  useEffect(() => {
    const root = directory.current
    if (!root || navigator.connection?.saveData || !window.IntersectionObserver) return
    const fine = matchMedia('(hover: hover) and (pointer: fine)')
    let frame, active, visible = false
    const reset = () => {
      cancelAnimationFrame(frame)
      active?.style.removeProperty('--tilt-x')
      active?.style.removeProperty('--tilt-y')
      active = null
    }
    const sync = () => {
      const run = visible && !document.hidden && !motionPreference.matches
      root.classList.toggle('objects-running', run)
      if (!run) reset()
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      sync()
    })
    function move(event) {
      if (!fine.matches || event.pointerType === 'touch' || !visible || motionPreference.matches) return
      const button = event.target.closest('.hp-svc-cat-head')
      if (button !== active) reset()
      if (!button) return
      active = button
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const r = button.getBoundingClientRect()
        button.style.setProperty('--tilt-x', ((event.clientX - r.left) / r.width - .5).toFixed(3))
        button.style.setProperty('--tilt-y', ((event.clientY - r.top) / r.height - .5).toFixed(3))
      })
    }
    observer.observe(root)
    root.addEventListener('pointermove', move)
    root.addEventListener('pointerleave', reset)
    document.addEventListener('visibilitychange', sync)
    motionPreference.addEventListener('change', sync)
    return () => {
      observer.disconnect()
      reset()
      root.removeEventListener('pointermove', move)
      root.removeEventListener('pointerleave', reset)
      document.removeEventListener('visibilitychange', sync)
      motionPreference.removeEventListener('change', sync)
    }
  }, [])
  return directory
}
