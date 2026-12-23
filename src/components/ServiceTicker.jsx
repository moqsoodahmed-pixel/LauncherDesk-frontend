import { motionPreference } from './motionPreference'
import { useLayoutEffect, useRef, useState } from 'react'
import './ServiceTicker.css'

const speed = 32 // CSS pixels per second

// Keep the whole link in view. Native focus scrolling may expose just one edge.
function revealLink(box, link) {
  const bounds = box.getBoundingClientRect()
  const label = link.getBoundingClientRect()
  if (label.left < bounds.left) box.scrollLeft -= Math.ceil(bounds.left - label.left)
  else if (label.right > bounds.right) box.scrollLeft += Math.ceil(label.right - bounds.right)
}

export default function ServiceTicker({ items }) {
  const viewport = useRef(null)
  const offset = useRef(0)
  const [copies, setCopies] = useState(2)
  const [focused, setFocused] = useState(false)
  const [reduced, setReduced] = useState(false)
  const manual = focused || reduced

  useLayoutEffect(() => {
    const media = motionPreference
    const update = () => setReduced(media.matches || !Element.prototype.animate)
    update()
    media.addEventListener('change', update)
    return () => media.removeEventListener('change', update)
  }, [])

  useLayoutEffect(() => {
    const box = viewport.current
    const track = box.firstElementChild
    const group = track.firstElementChild
    if (manual || !track.animate) {
      box.scrollLeft = offset.current
      const link = group.querySelector(':focus')
      if (link) revealLink(box, link)
      const remember = () => { offset.current = box.scrollLeft }
      box.addEventListener('scroll', remember)
      return () => box.removeEventListener('scroll', remember)
    }
    let motion, distance, disposed = false
    let visible = !window.IntersectionObserver
    const nav = box.parentElement
    let touching = false, resumeTimer
    function hold(event) {
      if (event.pointerType !== 'touch') return
      clearTimeout(resumeTimer)
      touching = true
      sync()
    }
    function release(event) {
      if (event.pointerType !== 'touch') return
      clearTimeout(resumeTimer)
      resumeTimer = setTimeout(() => { touching = false; sync() }, 900)
    }
    let hovering = nav.matches(':hover') && matchMedia('(hover:hover)').matches
    const sync = () => {
      if (visible && !document.hidden && !touching && !hovering) motion?.play()
      else motion?.pause()
    }
    function measure() {
      if (disposed) return
      const width = group.getBoundingClientRect().width
      if (!width) return
      setCopies(Math.ceil(box.clientWidth / width) + 1)
      if (distance === width) return
      const phase = motion ? (motion.currentTime * speed / 1000 % distance) / distance : (offset.current % width) / width
      motion?.cancel()
      distance = width
      box.scrollLeft = 0
      const duration = width / speed * 1000
      motion = track.animate([{ transform: 'translateX(0)' }, { transform: 'translateX(-' + width + 'px)' }],
        { duration, iterations: Infinity, easing: 'linear' })
      motion.currentTime = phase * duration
      sync()
    }
    const enter = e => { if (e.pointerType !== 'touch') { hovering = true; sync() } }
    const leave = () => { hovering = false; sync() }
    const resize = window.ResizeObserver && new ResizeObserver(measure)
    const intersection = window.IntersectionObserver && new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      sync()
    })
    measure()
    resize?.observe(box)
    resize?.observe(group)
    intersection?.observe(box)
    document.fonts?.ready.then(measure)
    document.addEventListener('visibilitychange', sync)
    nav.addEventListener('pointerenter', enter)
    nav.addEventListener('pointerleave', leave)
    nav.addEventListener('pointerdown', hold)
    nav.addEventListener('pointerup', release)
    nav.addEventListener('pointercancel', release)
    return () => {
      disposed = true
      clearTimeout(resumeTimer)
      resize?.disconnect()
      intersection?.disconnect()
      document.removeEventListener('visibilitychange', sync)
      nav.removeEventListener('pointerenter', enter)
      nav.removeEventListener('pointerleave', leave)
      nav.removeEventListener('pointerdown', hold)
      nav.removeEventListener('pointerup', release)
      nav.removeEventListener('pointercancel', release)
      const position = motion?.currentTime * speed / 1000 % distance
      motion?.cancel()
      if (Number.isFinite(position)) offset.current = position
    }
  }, [manual])

  return (
    <nav className="service-ticker" aria-label="Featured services">
      <div ref={viewport} className="st-window" data-manual={manual}
        onFocus={e => {
          if (!e.target.matches('a:focus-visible')) return
          setFocused(true)
          if (manual) revealLink(e.currentTarget, e.target)
        }}
        onBlur={e => {
          if (!e.currentTarget.contains(e.relatedTarget)) {
            if (manual) offset.current = e.currentTarget.scrollLeft
            setFocused(false)
          }
        }}>
        <div className="st-track">
          {Array.from({ length: manual ? 1 : copies }, (_, index) => (
            <div key={index} className="st-group" aria-hidden={index ? true : undefined}>
              {items.map(item => <a key={item.href} href={item.href} tabIndex={index ? -1 : undefined}
                onMouseDown={index ? e => { if (e.button === 0) e.preventDefault() } : undefined}>{item.label}</a>)}
            </div>
          ))}
        </div>
      </div>
    </nav>
  )
}
