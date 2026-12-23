import '../styles/publicExperience.css'
import usePageMotion from './usePageMotion'
import { Outlet, useLocation, useNavigate } from 'react-router-dom'
import { useEffect } from 'react'
import Navbar from './Navbar'
import Footer from './Footer'
import AIAssistant from './AIAssistant'

/* Map path prefixes to data-page values */
function getActivePage(pathname) {
  if (pathname === '/') return 'home'
  if (pathname.startsWith('/services')) return 'services'
  if (pathname.startsWith('/solutions')) return 'solutions'
  if (pathname.startsWith('/business-types')) return 'business-types'
  if (pathname.startsWith('/market')) return 'market'
  if (pathname.startsWith('/company')) return 'company'
  if (pathname.startsWith('/resources')) return 'resources'
  if (pathname.startsWith('/office-restore')) return 'office-restore'
  if (pathname.startsWith('/estamp')) return 'estamp'
  if (pathname.startsWith('/agreements')) return 'agreements'
  if (pathname.startsWith('/virtual-office')) return 'virtual-office'
  if (pathname.startsWith('/pricing')) return 'pricing'
  if (pathname.startsWith('/ai')) return 'ai'
  return ''
}

export default function Layout() {
  const location = useLocation()
  const activePage = getActivePage(location.pathname)

  const main = usePageMotion(location)
  const navigate = useNavigate()

  // Legacy content also uses plain anchors. Keep native downloads, external URLs,
  // modified clicks, and same-document fragments intact.
  function followInternalLink(event) {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    const link = event.target.closest('a[href]')
    if (!link || link.target || link.hasAttribute('download') || link.origin !== window.location.origin) return
    const { pathname, search, hash } = link
    if (pathname === location.pathname && hash && search === location.search) return
    if (pathname !== '/' && !/^\/(services|solutions|digital-marketing|business-types|company|careers|resources|pricing|ai|office-restore|agreements|estamp|market|marketplace|virtual-office|partner-register|legal|transparency|disclaimer)(\/|$)/.test(pathname)) return
    if (/\.[a-z0-9]+$/i.test(pathname)) return
    event.preventDefault()
    navigate({ pathname, search, hash })
  }

  /* FAQ accordion */
  useEffect(() => {
    const pairs = []
    document.querySelectorAll('.faq-q').forEach(q => {
      const handler = () => {
        const a = q.nextElementSibling
        const open = q.classList.contains('open')
        q.classList.toggle('open', !open)
        if (a) a.style.maxHeight = open ? null : a.scrollHeight + 'px'
      }
      q.addEventListener('click', handler)
      pairs.push({ q, handler })
    })
    return () => pairs.forEach(({ q, handler }) => q.removeEventListener('click', handler))
  }, [location.pathname])

  return (
    <div data-page={activePage} onClick={followInternalLink}>
      <Navbar activePage={activePage} />
      <main ref={main} className="page-transition">
        {/* Reset per-service forms when the service or jurisdiction changes. */}
        <Outlet key={location.pathname} />
      </main>
      <Footer />
      <div className="support-anchor"><AIAssistant /></div>
    </div>
  )
}
