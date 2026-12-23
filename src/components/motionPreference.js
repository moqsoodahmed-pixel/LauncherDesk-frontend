const system = matchMedia('(prefers-reduced-motion: reduce)')
const key = 'ld-reduce-motion'
const root = document.documentElement
try {
  root.toggleAttribute('data-reduce-motion', localStorage.getItem(key) === '1')
} catch { /* Storage may be disabled. */ }

export const motionPreference = {
  get matches() { return system.matches || root.hasAttribute('data-reduce-motion') },
  addEventListener(type, listener) {
    system.addEventListener(type, listener)
    window.addEventListener(key, listener)
  },
  removeEventListener(type, listener) {
    system.removeEventListener(type, listener)
    window.removeEventListener(key, listener)
  },
  set(value) {
    root.toggleAttribute('data-reduce-motion', value)
    try { localStorage.setItem(key, value ? '1' : '0') } catch { /* Session only */ }
    window.dispatchEvent(new Event(key))
  },
}
