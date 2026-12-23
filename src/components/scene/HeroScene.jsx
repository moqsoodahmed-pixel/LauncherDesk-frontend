import { motionPreference } from '../motionPreference'
import { useEffect, useRef } from 'react'
import './hero.css'

function loadFamily(kind) {
  switch (kind) {
    case 'search': case 'growth': return import('./search')
    case 'mobile': case 'tech': return import('./device')
    case 'automation': case 'network': case 'market': return import('./modules')
    case 'address': case 'workspace': return import('./office')
    case 'agreement': case 'formation': case 'finance': case 'filing': case 'stamp': return import('./paper')
    default: return import('./studio')
  }
}

export default function HeroScene({ kind, children }) {
  const slot = useRef(null)
  useEffect(() => {
    const host = slot.current
    const media = motionPreference
    if (!window.IntersectionObserver || !window.ResizeObserver || !window.WebGLRenderingContext) return
    let cleanup, version = 0
    function clear() {
      version++
      cleanup?.()
      cleanup = null
      host.querySelector('canvas')?.remove()
    }
    async function load() {
      clear()
      if (media.matches || navigator.connection?.saveData) return
      const expected = version
      try {
        const [{ mount }, model] = await Promise.all([import('./render'), loadFamily(kind)])
        if (expected !== version) return
        const canvas = document.createElement('canvas')
        host.append(canvas)
        cleanup = mount(canvas, model.default, kind, () => canvas.remove())
      } catch { if (expected === version) clear() }
    }
    // Let HTML and the static preview paint before compiling shaders.
    const idle = window.requestIdleCallback
      ? window.requestIdleCallback(load, { timeout: 1200 })
      : setTimeout(load, 100)
    const change = () => {
      if (media.matches) clear()
      else load()
    }
    media.addEventListener('change', change)
    return () => {
      if (window.cancelIdleCallback) window.cancelIdleCallback(idle)
      else clearTimeout(idle)
      media.removeEventListener('change', change)
      clear()
    }
  }, [kind])
  return <div className={'scene-slot scene-' + kind} ref={slot} aria-hidden="true">{children}</div>
}
