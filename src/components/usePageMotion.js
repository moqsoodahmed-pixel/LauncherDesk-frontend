import { motionPreference } from './motionPreference'
import { useLayoutEffect, useRef } from 'react'

const revealTargets = [
  '.hp-trust-pill', '.business-links a', '.hp-stats-item',
  '.hp-why-feat', '.proof-corporate-card', '.hp-faq-item',
  '.hp-cta-card', '.vo-plan-card', '.vo-why-card', '.cw-seat-card', '.io-type-card',
  '.agr-sec > .agr-wrap > h2', '.lde-state-card', '.mk-chip', '.service-links-grid a', '.or-mini-item', '.rpp-card', '.mk-card', '.agr-card', '.reveal-up',
].join(',')

// Only animate elements when they arrive. No hidden pre-animation state.
export default function usePageMotion(location) {
  const main = useRef(null)
  const previous = useRef(null)
  useLayoutEffect(() => {
    const root = main.current
    const path = location.pathname
    const changed = previous.current !== path
    previous.current = path
    if (location.hash) {
      const anchor = document.getElementById(location.hash.slice(1))
      anchor?.scrollIntoView({ behavior: 'instant' })
    } else if (changed) {
      window.scrollTo({ top: 0, behavior: 'instant' })
    }
    root.querySelectorAll('.reveal-up,.cc-panel,.dash').forEach(el => el.classList.add('in'))
    root.querySelectorAll('[data-fill]').forEach(el => { el.style.width = el.dataset.fill + '%' })
    const preference = motionPreference
    if (!root.animate || preference.matches) return
    const animations = new Set()
    const ease = getComputedStyle(root).getPropertyValue('--motion-ease').trim()
    function play(el, frames, duration, delay = 0) {
      if (preference.matches || el.matches(':focus-within')) return
      let anim
      try {
        anim = el.animate(frames, { duration, delay, easing: ease || 'ease-out', fill: 'backwards' })
      } catch { return }
      animations.add(anim)
      anim.onfinish = () => animations.delete(anim)
    }
    if (changed && path !== '/') {
      const art = root.querySelector('.topic-photo, .topic-categories')
      if (art) play(art, [{ opacity: .8, translate: '10px 0' }, { opacity: 1, translate: '0 0' }], 360)
    }
    let observer
    if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver(entries => {
        let index = 0
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          const el = entry.target
          observer.unobserve(el)
          if (el.dataset.revealed || el.matches(':focus-within')) continue
          el.dataset.revealed = 'true'
          play(el, [{ opacity: .82, translate: '0 8px' }, { opacity: 1, translate: '0 0' }],
            430, Math.min(index++, 5) * 55)
        }
      })
      root.querySelectorAll(revealTargets).forEach(el => {
        if (!el.parentElement.closest(revealTargets) && !el.closest('.page-hero,.intro,.topic-frame,.or-hero,.cw-hero,.vo-hero,.io-hero,.lde-hero')) observer.observe(el)
      })
    }
    const stop = () => {
      observer?.disconnect()
      animations.forEach(animation => animation.cancel())
    }
    preference.addEventListener('change', stop)
    return () => {
      preference.removeEventListener('change', stop)
      stop()
    }
  }, [location.pathname, location.hash])
  return main
}
