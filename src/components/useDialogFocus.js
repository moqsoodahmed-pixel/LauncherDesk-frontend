import { useEffect, useRef } from 'react'

const stack = []
let overflow
let padding

// Shared lock prevents an underlying panel from unlocking an active dialog.
export default function useDialogFocus(open, onEscape) {
  const ref = useRef(null)
  const escape = useRef(onEscape)
  useEffect(() => { escape.current = onEscape }, [onEscape])
  useEffect(() => {
    const dialog = ref.current
    if (!open || !dialog) return
    const trigger = document.activeElement
    const body = document.body
    if (!stack.length) {
      overflow = body.style.overflow
      padding = body.style.paddingRight
      const gutter = window.innerWidth - document.documentElement.clientWidth
      if (gutter) body.style.paddingRight = parseFloat(getComputedStyle(body).paddingRight) + gutter + 'px'
      body.style.overflow = 'hidden'
    }
    stack.push(dialog)
    const controls = () => Array.from(dialog.querySelectorAll(
      'button:enabled, a[href], input:enabled, select:enabled, textarea:enabled, [tabindex="0"]'
    )).filter(el => !el.closest('[inert]') && el.tabIndex >= 0 && el.getClientRects().length && getComputedStyle(el).visibility !== 'hidden')
    const first = dialog.querySelector('[data-initial-focus]') || controls()[0]
    first?.focus({ preventScroll: true })

    function handleKey(event) {
      if (event.defaultPrevented || stack.at(-1) !== dialog) return
      if (event.key === 'Escape') {
        escape.current?.()
        return
      }
      if (event.key !== 'Tab') return
      const elements = controls()
      const edge = event.shiftKey ? elements[0] : elements.at(-1)
      if (document.activeElement === edge || !dialog.contains(document.activeElement)) {
        event.preventDefault()
        const next = event.shiftKey ? elements.at(-1) : elements[0]
        next?.focus()
      }
    }
    document.addEventListener('keydown', handleKey)
    return () => {
      document.removeEventListener('keydown', handleKey)
      stack.splice(stack.indexOf(dialog), 1)
      if (!stack.length) {
        body.style.overflow = overflow
        body.style.paddingRight = padding
      }
      const target = trigger?.closest('.fab-dock-menu') ? document.querySelector('.fab-launcher-trigger') : trigger
      target?.focus({ preventScroll: true })
    }
  }, [open])
  return ref
}

// Only explicit dismissals animate out. Route changes unmount immediately.
export function useModal(onClose, busy = false) {
  const exiting = useRef(null)
  const ref = useDialogFocus(true, dismiss)
  function dismiss() {
    const dialog = ref.current
    if (busy || exiting.current || !dialog) return
    if (!dialog.animate || matchMedia('(prefers-reduced-motion: reduce)').matches) {
      onClose()
      return
    }
    dialog.inert = true
    const animation = dialog.parentElement.animate([{ opacity: 1 }, { opacity: 0 }], {
      duration: 200, easing: 'ease-out', fill: 'forwards',
    })
    exiting.current = animation
    animation.onfinish = () => { if (ref.current === dialog) onClose() }
  }
  useEffect(() => () => exiting.current?.cancel(), [])
  return { ref, dismiss }
}
