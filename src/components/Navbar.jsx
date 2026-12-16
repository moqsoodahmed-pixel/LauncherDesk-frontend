import { useEffect, useRef, useState, useCallback } from 'react'
import { motion } from 'framer-motion'
import logoImg from '../assets/launcherdesk-logo-animated-BMOHLLXe.gif'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useUserAuth } from '../context/UserAuthContext'
import { usePortalAuth } from '../context/PortalAuthContext'
import { useAdminAuth } from '../context/AdminAuthContext'
import { useSalesAuth } from '../context/SalesAuthContext'
import { usePartnerAuth } from '../context/PartnerAuthContext'
import { searchWebsite } from '../data/searchIndex'
import MobileDrawer from './MobileDrawer'

const I = {
  rocket: 'M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09zM12 15l-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2zM9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0',
  chev: 'm6 9 6 6 6-6',
  list: 'M4 6h16M4 12h16M4 18h16',
  wa: 'M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8z',
  crm: 'M17 21v-2a4 4 0 0 0-3-3.87M9 21v-2a4 4 0 0 1 3-3.87M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM20 8v6M23 11h-6',
  erp: 'M12 2 2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5',
  project: 'M3 3h18v18H3zM9 3v18M15 3v18M9 9h6M9 14h6',
  hr: 'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM19 8v6M22 11h-6',
  box: 'M21 8v8a2 2 0 0 1-1 1.73l-7 4a2 2 0 0 1-2 0l-7-4A2 2 0 0 1 3 16V8a2 2 0 0 1 1-1.73l7-4a2 2 0 0 1 2 0l7 4A2 2 0 0 1 21 8zm-18-.7 8.7 5 8.7-5M12 22V12',
  clm: 'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h6M14 2v6h6M14 2l6 6M9 13h4M9 17h2M14.5 19.5 17 22l4-4.5',
}

/* ─── Search bar styles injected once ─────────────────────────────────────── */
const SEARCH_STYLES = `
.ld-search-wrap{position:relative;display:flex;align-items:center}
.ld-search-btn{display:flex;align-items:center;justify-content:center;width:38px;height:38px;border:1px solid rgba(0,0,0,.08);border-radius:999px;background:rgba(0,0,0,.04);box-shadow:0 1px 3px rgba(0,0,0,.06);cursor:pointer;transition:all .22s cubic-bezier(.16,1,.3,1),box-shadow .22s ease,background .18s,color .18s;color:#1E293B;flex-shrink:0}
.ld-search-btn:hover{background:linear-gradient(135deg, #1E90FF 0%, #8B5CF6 100%) !important;color:#FFFFFF !important;transform:scale(1.04) !important;border-color:transparent !important;box-shadow:0 4px 18px rgba(30,144,255,.40), 0 2px 10px rgba(139,92,246,.35) !important}
.ld-search-btn svg{stroke:currentColor;transition:stroke .22s ease}
.ld-search-btn:hover svg{stroke:#FFFFFF}
@media (max-width: 640px) {
  .ld-search-btn { width: 34px; height: 34px; }
  .ld-search-btn svg { width: 15px; height: 15px; }
}
.ld-search-overlay{position:fixed;inset:0;z-index:999;background:rgba(10,14,20,.82);backdrop-filter:blur(20px);-webkit-backdrop-filter:blur(20px);display:flex;align-items:flex-start;justify-content:center;padding-top:80px;animation:srchIn .15s ease}
@keyframes srchIn{from{opacity:0}to{opacity:1}}
.ld-search-box{background:rgba(22,27,34,.96);border:1px solid rgba(255,255,255,.08);border-radius:18px;width:100%;max-width:620px;box-shadow:0 24px 64px rgba(0,0,0,.6),0 0 32px rgba(30,111,251,.15);backdrop-filter:blur(24px);-webkit-backdrop-filter:blur(24px);overflow:hidden;animation:srchUp .2s cubic-bezier(.16,1,.3,1)}
@keyframes srchUp{from{transform:translateY(-16px) scale(.97);opacity:0}to{transform:none;opacity:1}}
.ld-search-input-row{display:flex;align-items:center;gap:12px;padding:16px 20px;border-bottom:1px solid rgba(255,255,255,.08)}
.ld-search-input{flex:1;border:none;outline:none;font-size:16px;font-family:inherit;color:#FFFFFF;background:transparent}
.ld-search-input::placeholder{color:#B9C2CF}
.ld-search-esc{display:flex;align-items:center;justify-content:center;width:26px;height:26px;color:#94A3B8;border:1px solid rgba(255,255,255,.12);border-radius:6px;background:rgba(255,255,255,.05);cursor:pointer;flex-shrink:0;padding:0;transition:all .15s}
.ld-search-esc:hover{background:rgba(56,189,248,.12);color:#38BDF8;border-color:rgba(56,189,248,.3)}
.ld-search-result{display:flex;align-items:flex-start;gap:12px;padding:12px 20px;cursor:pointer;transition:background .12s;text-decoration:none;color:inherit}
.ld-search-result:hover,.ld-search-result:focus{background:rgba(255,255,255,.06);outline:none}
.ld-search-result-badge{display:inline-block;font-size:10px;font-weight:700;padding:2px 8px;border-radius:20px;background:rgba(30,111,251,.15);color:#38BDF8;border:1px solid rgba(30,111,251,.25);flex-shrink:0;margin-top:2px;letter-spacing:.04em}
.ld-search-result-title{font-size:13.5px;font-weight:700;color:#FFFFFF;line-height:1.3;margin-bottom:2px}
.ld-search-result-desc{font-size:12px;color:#B9C2CF;line-height:1.4}
.ld-search-empty{padding:32px 20px;text-align:center;color:#B9C2CF;font-size:14px}
.ld-search-hint{padding:16px 20px;font-size:12px;color:#B9C2CF;line-height:1.8}
.ld-search-hint-row{display:flex;flex-wrap:wrap;gap:8px;margin-top:8px}
.ld-search-chip{background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.08);border-radius:20px;padding:4px 12px;font-size:12px;font-weight:600;color:#FFFFFF;cursor:pointer;font-family:inherit;transition:all .15s}
.ld-search-chip:hover{background:rgba(30,111,251,.15);border-color:rgba(30,111,251,.3);color:#38BDF8}
`

/* ─── Search overlay ─────────────────────────────────────────────────────── */
function SearchOverlay({ onClose }) {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState([])
  const inputRef = useRef(null)
  const navigate = useNavigate()

  useEffect(() => {
    inputRef.current?.focus()
    const onKey = e => { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [onClose])

  const handleQuery = useCallback(q => {
    setQuery(q)
    setResults(searchWebsite(q))
  }, [])

  const go = useCallback(path => {
    onClose()
    navigate(path)
  }, [onClose, navigate])

  const suggestions = ['Private Limited Registration', 'GST Registration', 'Trademark', 'Virtual Office', 'Payroll']

  return (
    <div className="ld-search-overlay" onClick={e => { if (e.target === e.currentTarget) onClose() }}>
      <div className="ld-search-box" role="dialog" aria-label="Site search" aria-modal="true">
        <div className="ld-search-input-row">
          <svg viewBox="0 0 24 24" width={18} height={18} fill="none" stroke="#94A3B8" strokeWidth={2} strokeLinecap="round"><circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" /></svg>
          <input
            ref={inputRef}
            className="ld-search-input"
            placeholder="Search services, registrations, compliance…"
            value={query}
            onChange={e => handleQuery(e.target.value)}
            aria-label="Search"
            autoComplete="off"
          />
          <button className="ld-search-esc" onClick={onClose} aria-label="Close search">
            <svg viewBox="0 0 24 24" width={14} height={14} fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        <div className="ld-search-results">
          {query && results.length === 0 && (
            <div className="ld-search-empty">
              No results for "<strong>{query}</strong>", try a different keyword.
            </div>
          )}
          {results.map(item => (
            <a key={item.id + item.path} className="ld-search-result" href={item.path}
              onClick={e => { e.preventDefault(); go(item.path) }}
              tabIndex={0}
              onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); go(item.path) } }}
            >
              <div style={{ flex: 1, minWidth: 0 }}>
                <div className="ld-search-result-title">{item.title}</div>
                <div className="ld-search-result-desc">{item.desc}</div>
              </div>
              <span className="ld-search-result-badge">{item.badge || item.category}</span>
            </a>
          ))}
          {!query && (
            <div className="ld-search-hint">
              <span style={{ fontWeight: 600, color: '#B9C2CF' }}>Quick searches</span>
              <div className="ld-search-hint-row">
                {suggestions.map(s => (
                  <button key={s} className="ld-search-chip" onClick={() => handleQuery(s)}>{s}</button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

function SvcLink({ href, title, desc }) {
  return (
    <a className="mp-svc" href={href}>
      <span className="mp-svc-name">{title}</span>
      {desc && <span className="mp-svc-desc">{desc}</span>}
    </a>
  )
}

function MegaRegistrations() {
  return (
    <div className="mega mp-mega">
      <div className="mp-body">
        <div className="mp-left">
          <button className="mp-cat mp-cat--active" data-mp-cat="inc"><span className="mp-cat-label">Business Incorporation</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m9 18 6-6-6-6" /></svg></button>
          <button className="mp-cat" data-mp-cat="cert"><span className="mp-cat-label">Certifications</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m9 18 6-6-6-6" /></svg></button>
        </div>
        <div className="mp-right">
          <div className="mp-panel mp-panel--active" data-mp-panel="inc">
            <div className="mp-panel-head">Business Incorporation</div>
            <div className="mp-svc-grid">
              <SvcLink href="/services/private-limited-company-registration" title="Private Limited Company Registration" desc="Incorporate a Pvt Ltd, the startup standard" />
              <SvcLink href="/services/llp-registration" title="LLP Registration" desc="Flexible partner-owned structure" />
              <SvcLink href="/services/opc-registration" title="One Person Company Registration" desc="Full limited liability for a solo founder" />
            </div>
          </div>
          <div className="mp-panel" data-mp-panel="cert">
            <div className="mp-panel-head">Certifications</div>
            <div className="mp-svc-grid">
              <SvcLink href="/services/startup-india-dpiit" title="Start-up India Registration" desc="DPIIT recognition &amp; benefits" />
              <SvcLink href="/services/msme-registration" title="MSME Udyam Registration" desc="Credit access &amp; government benefits" />
              <SvcLink href="/services/iso-certification" title="ISO Certification" desc="International quality standards" />
              <SvcLink href="/services/gst-registration" title="GST Registration" desc="Goods &amp; Services Tax number" />
              <SvcLink href="/services/trademark-registration" title="Trademark Registration" desc="Protect your brand name &amp; logo" />
            </div>
          </div>
        </div>
      </div>
      <div className="mp-foot-wrap"><div className="mp-footer"><a href="/services">View all registrations &amp; services →</a></div></div>
    </div>
  )
}

function MegaIT() {
  return (
    <div className="mega mp-mega">
      <div className="mp-body">
        <div className="mp-left">
          <button className="mp-cat mp-cat--active" data-mp-cat="web"><span className="mp-cat-label">Website Development</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m9 18 6-6-6-6" /></svg></button>
          <button className="mp-cat" data-mp-cat="mob"><span className="mp-cat-label">Mobile Solutions</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m9 18 6-6-6-6" /></svg></button>
          <button className="mp-cat" data-mp-cat="mkt"><span className="mp-cat-label">AI Automation</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m9 18 6-6-6-6" /></svg></button>
          <button className="mp-cat" data-mp-cat="s30"><span className="mp-cat-label">Digital Marketing</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m9 18 6-6-6-6" /></svg></button>
        </div>
        <div className="mp-right">
          <div className="mp-panel mp-panel--active" data-mp-panel="web">
            <div className="mp-panel-head">Website Development</div>
            <div className="mp-svc-grid">
              <SvcLink href="/services/website-development" title="Website Development Packages" desc="Static, dynamic &amp; e-commerce websites" />
              <SvcLink href="/services/crm-setup-lead-management" title="CRM Website or Portal Development" desc="Customer portals &amp; dashboards" />
            </div>
          </div>
          <div className="mp-panel" data-mp-panel="mob">
            <div className="mp-panel-head">Mobile Solutions</div>
            <div className="mp-svc-grid">
              <SvcLink href="/services/mobile-app-development" title="Mobile Application Development" desc="iOS &amp; Android native or hybrid apps" />
              <SvcLink href="/services/software-saas-development" title="Custom Software Development" desc="Bespoke systems &amp; platforms" />
              <SvcLink href="/services/hrms" title="HRMS Software Development" desc="HR, attendance, leave &amp; payroll in one system" />
            </div>
          </div>
          <div className="mp-panel" data-mp-panel="mkt">
            <div className="mp-panel-head">AI Automation</div>
            <div className="mp-grp-grid">
              {[
                ['AI Assistants & Chatbots', [
                  { name: 'WhatsApp Chatbot', href: '/services/whatsapp-chatbot' },
                  { name: 'AI Voice Agent', href: '/services/ai-voice-agent' },
                  { name: 'AI-Powered CRM', href: '/services/ai-powered-crm' },
                ]],
                ['Messaging Automation', [
                  { name: 'SMS Blasting & Bulk SMS', href: '/services/sms-blasting' },
                  { name: 'Email Blasting & Campaigns', href: '/services/email-blasting' },
                  { name: 'WhatsApp Business API', href: '/services/whatsapp-business-api' },
                  { name: 'WhatsApp Automation', href: '/services/whatsapp-business-api' },
                ]],
                ['Workflow & CRM Automation', [
                  { name: 'CRM Setup & Integration', href: '/services/crm-setup-lead-management' },
                  { name: 'Workflow Automation', href: '/services/business-automation' },
                  { name: 'Lead Management', href: '/services/crm-setup-lead-management' },
                  { name: 'Business Automation', href: '/services/business-automation' },
                  { name: 'Sales Quotation', href: '/salesQuotation' },
                ]],
              ].map(([group, items]) => (
                <div key={group} className="mp-grp">
                  <div className="mp-grp-h">{group}</div>
                  {items.map(item => <SvcLink key={item.name} href={item.href} title={item.name} />)}
                </div>
              ))}
            </div>
          </div>    <div className="mp-panel" data-mp-panel="s30">
            <div className="mp-panel-head">Digital Marketing</div>
            <div className="mp-grp-grid">
              {[
                ['SEO & Content', [
                  { name: 'SEO & Search Marketing', href: '/services/seo-marketing' },
                  { name: 'Content Marketing', href: '/services/content-marketing' },
                  { name: 'AI Search Optimization', href: '/services/ai-search-optimization' },
                ]],
                ['Paid Advertising & Branding', [
                  { name: 'Google Ads Management', href: '/services/google-ads-paid-marketing' },
                  { name: 'Meta & Instagram Ads', href: '/services/meta-instagram-ads' },
                  { name: 'YouTube Advertising', href: '/services/youtube-advertising' },
                  { name: 'Branding & Logo Design', href: '/services/branding-logo-design' },
                  { name: 'Ad Creative Design', href: '/services/ad-creative-design' },
                  { name: 'Marketing Collaterals', href: '/services/marketing-collaterals' },
                ]],
              ].map(([group, items]) => (
                <div key={group} className="mp-grp">
                  <div className="mp-grp-h">{group}</div>
                  {items.map(item => <SvcLink key={item.name} href={item.href} title={item.name} />)}
                </div>
              ))}
            </div>
          </div>  </div>
      </div>
      <div className="mp-foot-wrap"><div className="mp-footer"><a href="/services">View all IT services →</a>&nbsp;&nbsp;<span style={{ opacity: 0.4 }}>|</span>&nbsp;&nbsp;<a href="/digital-marketing">View Digital Marketing →</a></div></div>
    </div>
  )
}

function MegaMarket() {
  const cats = [
    { slug: 'crm', icon: I.crm, name: 'CRM', desc: 'Sales & customer pipelines' },
    { slug: 'erp', icon: I.erp, name: 'ERP', desc: 'Run your whole operation' },
    { slug: 'project-management', icon: I.project, name: 'Project Management', desc: 'Plan, track & ship work' },
    { slug: 'hr-payroll', icon: I.hr, name: 'HR & Payroll', desc: 'Hiring, PF/ESI, salaries' },
    { slug: 'inventory', icon: I.box, name: 'Inventory Management', desc: 'Stock, warehouses, orders' },
    { slug: 'whatsapp', icon: I.wa, name: 'WhatsApp Automation', desc: 'Bots, broadcasts & flows' },
    { slug: 'clm', icon: I.clm, name: 'CLM', desc: 'Contracts & e-sign' },
  ]
  return (
    <div className="mega mn-market">
      <div className="mn-col">
        <div className="mn-col-h">Software categories</div>
        {cats.map(c => (
          <a key={c.slug} className="mn-li mn-li-ic" href={`/market/category?cat=${c.slug}`}>
            <span className="mn-ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">{c.icon.split('|').map((p, i) => <path key={i} d={p} />)}</svg></span>
            <span className="mn-tx"><b>{c.name}</b><em>{c.desc}</em></span>
          </a>
        ))}
      </div>
      <div className="mn-all"><a href="/market">Browse all software →</a></div>
    </div>
  )
}

function LoginDropdown() {
  const { isLoggedIn: isUserLoggedIn, user: normalUser, logout: logoutUser } = useUserAuth()
  const { user: portalUser, logout: logoutPortal } = usePortalAuth()
  const adminAuth = useAdminAuth()
  const salesAuth = useSalesAuth()
  const partnerAuth = usePartnerAuth()
  const [open, setOpen] = useState(false)
  const ref = useRef()
  const navigate = useNavigate()

  useEffect(() => {
    const handler = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false) }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  // Resolve active logged-in account across all role sessions
  let activeUser = null
  let roleLabel = 'Client Portal'
  let dashboardPath = '/client/dashboard'
  let logoutFn = logoutUser

  if (portalUser) {
    activeUser = portalUser
    logoutFn = logoutPortal
    if (portalUser.role === 'SUPER_ADMIN') {
      dashboardPath = '/super-admin/dashboard'
      roleLabel = 'Super Admin Portal'
    } else if (portalUser.role === 'ADMIN') {
      dashboardPath = '/admin/dashboard'
      roleLabel = 'Admin Portal'
    } else {
      dashboardPath = '/client/dashboard'
      roleLabel = 'Client Portal'
    }
  } else if (adminAuth?.isLoggedIn && adminAuth?.user) {
    activeUser = adminAuth.user
    if (adminAuth.user.role === 'super_admin' || ['moqsood.ahmed@gmail.com', 'moqsood@launcherdesk.com'].includes((adminAuth.user.email || '').toLowerCase())) {
      dashboardPath = '/super-admin/dashboard'
      roleLabel = 'Super Admin Portal'
    } else {
      dashboardPath = '/admin/dashboard'
      roleLabel = 'Admin Portal'
    }
    logoutFn = adminAuth.logout
  } else if (salesAuth?.isLoggedIn && salesAuth?.user) {
    activeUser = salesAuth.user
    dashboardPath = '/sales/dashboard'
    roleLabel = 'Sales CRM'
    logoutFn = salesAuth.logout
  } else if (partnerAuth?.isLoggedIn && partnerAuth?.partner) {
    activeUser = partnerAuth.partner
    dashboardPath = '/partner/dashboard'
    roleLabel = 'Partner Portal'
    logoutFn = partnerAuth.logout
  } else if (isUserLoggedIn && normalUser) {
    activeUser = normalUser
    dashboardPath = '/client/dashboard'
    roleLabel = 'Client Portal'
    logoutFn = logoutUser
  }

  if (activeUser) {
    const rawName = activeUser.name || activeUser.fullName || activeUser.contactName || activeUser.companyName || (activeUser.email ? activeUser.email.split('@')[0] : 'Account')
    const displayName = rawName.trim().split(' ')[0]
    const initial = (displayName.charAt(0) || 'U').toUpperCase()

    return (
      <div ref={ref} style={{ position: 'relative' }} className="nav-auth-wrap">
        <button
          onClick={() => setOpen(o => !o)}
          className="nav-acc-btn"
          aria-expanded={open}
          aria-label={`User account menu for ${displayName}`}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            border: open ? '1px solid #1E90FF' : '1px solid rgba(0, 0, 0, 0.10)',
            background: open ? '#FFFFFF' : 'rgba(0, 0, 0, 0.04)',
            borderRadius: 999,
            padding: '0 14px 0 6px',
            height: 38,
            fontSize: 13.5,
            fontWeight: 700,
            cursor: 'pointer',
            color: open ? '#1E90FF' : '#1E293B',
            fontFamily: 'inherit',
            letterSpacing: '.01em',
            boxShadow: open ? '0 4px 16px rgba(30, 144, 255, 0.22)' : '0 1px 2px rgba(0, 0, 0, 0.05)',
            transition: 'all 0.22s cubic-bezier(0.16, 1, 0.3, 1)'
          }}
          onMouseEnter={e => {
            e.currentTarget.style.background = '#FFFFFF'
            e.currentTarget.style.borderColor = '#1E90FF'
            e.currentTarget.style.color = '#1E90FF'
            e.currentTarget.style.boxShadow = '0 4px 16px rgba(30, 144, 255, 0.25)'
            e.currentTarget.style.transform = 'translateY(-1px)'
            const chev = e.currentTarget.querySelector('.nav-acc-chev')
            if (chev) chev.style.stroke = '#1E90FF'
          }}
          onMouseLeave={e => {
            if (!open) {
              e.currentTarget.style.background = 'rgba(0, 0, 0, 0.04)'
              e.currentTarget.style.borderColor = 'rgba(0, 0, 0, 0.10)'
              e.currentTarget.style.color = '#1E293B'
              e.currentTarget.style.boxShadow = '0 1px 2px rgba(0, 0, 0, 0.05)'
              e.currentTarget.style.transform = 'none'
              const chev = e.currentTarget.querySelector('.nav-acc-chev')
              if (chev) chev.style.stroke = '#64748B'
            }
          }}
        >
          <span
            className="nav-acc-avatar"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: 26,
              height: 26,
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #1E90FF 0%, #8B5CF6 100%)',
              color: '#FFFFFF',
              fontSize: 12,
              fontWeight: 800,
              flexShrink: 0,
              boxShadow: '0 2px 6px rgba(30, 144, 255, 0.35)'
            }}
          >
            {initial}
          </span>
          <span className="nav-acc-name" style={{ color: 'inherit', fontWeight: 700 }}>
            {displayName}
          </span>
          <svg
            className="nav-acc-chev"
            viewBox="0 0 24 24"
            width={12}
            height={12}
            fill="none"
            stroke={open ? '#1E90FF' : '#64748B'}
            strokeWidth={2.5}
            style={{
              transform: open ? 'rotate(180deg)' : 'none',
              transition: 'transform 0.22s cubic-bezier(0.16, 1, 0.3, 1), stroke 0.2s ease',
              flexShrink: 0
            }}
          >
            <path d="m6 9 6 6 6-6" />
          </svg>
        </button>
        {open && (
          <div
            style={{
              position: 'absolute',
              top: 'calc(100% + 8px)',
              right: 0,
              background: 'rgba(15, 23, 42, 0.98)',
              border: '1px solid rgba(255, 255, 255, 0.12)',
              backdropFilter: 'blur(24px)',
              WebkitBackdropFilter: 'blur(24px)',
              borderRadius: 14,
              boxShadow: '0 20px 48px rgba(0, 0, 0, 0.45), 0 0 24px rgba(30, 111, 251, 0.18)',
              minWidth: 240,
              overflow: 'hidden',
              zIndex: 200,
              animation: 'srchUp 0.18s cubic-bezier(0.16, 1, 0.3, 1)'
            }}
          >
            <div style={{ padding: '14px 18px', borderBottom: '1px solid rgba(255, 255, 255, 0.08)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: 32,
                    height: 32,
                    borderRadius: '50%',
                    background: 'linear-gradient(135deg, #1E90FF 0%, #8B5CF6 100%)',
                    color: '#FFFFFF',
                    fontSize: 13,
                    fontWeight: 800,
                    flexShrink: 0,
                    boxShadow: '0 2px 8px rgba(30, 144, 255, 0.35)'
                  }}
                >
                  {initial}
                </span>
                <div style={{ minWidth: 0, flex: 1 }}>
                  <div style={{ fontSize: 13.5, fontWeight: 700, color: '#F8FAFC', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {activeUser.name || activeUser.fullName || activeUser.companyName || displayName}
                  </div>
                  {activeUser.email && (
                    <div style={{ fontSize: 11, color: '#94A3B8', fontWeight: 500, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      {activeUser.email}
                    </div>
                  )}
                </div>
              </div>
              <span
                style={{
                  display: 'inline-block',
                  fontSize: 10,
                  color: '#38BDF8',
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  letterSpacing: '.06em',
                  background: 'rgba(56, 189, 248, 0.12)',
                  border: '1px solid rgba(56, 189, 248, 0.25)',
                  padding: '2px 8px',
                  borderRadius: 999
                }}
              >
                {roleLabel}
              </span>
            </div>
            <Link
              to={dashboardPath}
              onClick={() => setOpen(false)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 9,
                padding: '12px 18px',
                fontSize: 13.5,
                fontWeight: 600,
                color: '#38BDF8',
                textDecoration: 'none',
                transition: 'background .15s'
              }}
              onMouseEnter={e => e.currentTarget.style.background = 'rgba(255, 255, 255, 0.06)'}
              onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
            >
              <svg viewBox="0 0 24 24" width={16} height={16} fill="none" stroke="currentColor" strokeWidth={2}>
                <rect x="3" y="3" width="7" height="7" /><rect x="14" y="3" width="7" height="7" /><rect x="14" y="14" width="7" height="7" /><rect x="3" y="14" width="7" height="7" />
              </svg>
              <span>Go to {roleLabel}</span>
            </Link>
            <button
              onClick={async () => {
                setOpen(false)
                try { await logoutFn() } catch {}
                navigate('/')
              }}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 9,
                width: '100%',
                textAlign: 'left',
                padding: '12px 18px',
                fontSize: 13.5,
                fontWeight: 600,
                color: '#F87171',
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                fontFamily: 'inherit',
                borderTop: '1px solid rgba(255, 255, 255, 0.08)',
                transition: 'background .15s'
              }}
              onMouseEnter={e => e.currentTarget.style.background = 'rgba(239, 68, 68, 0.10)'}
              onMouseLeave={e => e.currentTarget.style.background = 'none'}
            >
              <svg viewBox="0 0 24 24" width={16} height={16} fill="none" stroke="currentColor" strokeWidth={2}>
                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" /><polyline points="16 17 21 12 16 7" /><line x1="21" y1="12" x2="9" y2="12" />
              </svg>
              <span>Log Out</span>
            </button>
          </div>
        )}
      </div>
    )
  }

  return (
    <div ref={ref} style={{ position: 'relative' }} className="nav-auth-wrap">
      <Link
        to="/user/login"
        className="nav-login-btn"
        style={{
          display: 'flex', alignItems: 'center', gap: 6,
          border: '1px solid rgba(0,0,0,.10)',
          background: 'rgba(0,0,0,.04)',
          borderRadius: 999, padding: '0 18px', height: 38,
          fontSize: 13.5, fontWeight: 700, cursor: 'pointer',
          color: '#1E293B', fontFamily: 'inherit', letterSpacing: '.01em',
          boxShadow: '0 1px 2px rgba(0,0,0,.05)',
          textDecoration: 'none',
          transition: 'all .22s cubic-bezier(.16,1,.3,1)'
        }}
        onMouseEnter={e => {
          e.currentTarget.style.background = '#FFFFFF'
          e.currentTarget.style.borderColor = '#1E90FF'
          e.currentTarget.style.color = '#1E90FF'
          e.currentTarget.style.boxShadow = '0 4px 16px rgba(30,144,255,.25)'
          e.currentTarget.style.transform = 'translateY(-1px)'
        }}
        onMouseLeave={e => {
          e.currentTarget.style.background = 'rgba(0,0,0,.04)'
          e.currentTarget.style.borderColor = 'rgba(0,0,0,.10)'
          e.currentTarget.style.color = '#1E293B'
          e.currentTarget.style.boxShadow = '0 1px 2px rgba(0,0,0,.05)'
          e.currentTarget.style.transform = 'none'
        }}
      >
        <svg viewBox="0 0 24 24" width={14} height={14} fill="none" stroke="currentColor" strokeWidth={2}><circle cx="12" cy="8" r="4" /><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" /></svg>
        <span>Login</span>
      </Link>
    </div>
  )
}

export default function Navbar({ activePage = '' }) {
  const { isLoggedIn: isUserLoggedIn, user: normalUser } = useUserAuth()
  const { user: portalUser } = usePortalAuth()
  const adminAuth = useAdminAuth()
  const salesAuth = useSalesAuth()
  const partnerAuth = usePartnerAuth()

  const isAnyLoggedIn = Boolean(
    portalUser ||
    (adminAuth?.isLoggedIn && adminAuth?.user) ||
    (salesAuth?.isLoggedIn && salesAuth?.user) ||
    (partnerAuth?.isLoggedIn && partnerAuth?.partner) ||
    (isUserLoggedIn && normalUser)
  )

  const navRef = useRef(null)
  const mainNavRef = useRef(null)
  const [searchOpen, setSearchOpen] = useState(false)
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [hoveredNav, setHoveredNav] = useState(null)
  const [pill, setPill] = useState({ left: 0, width: 0, opacity: 0 })

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Sliding active-item pill: settle on the active item, glide to whichever is hovered
  const movePillTo = useCallback(el => {
    const nav = mainNavRef.current
    if (!nav || !el) return
    const navRect = nav.getBoundingClientRect()
    const rect = el.getBoundingClientRect()
    setPill({ left: rect.left - navRect.left, width: rect.width, opacity: 1 })
  }, [])

  const restorePill = useCallback(() => {
    const nav = mainNavRef.current
    if (!nav) return
    const activeEl = nav.querySelector('.nav-item.active')
    if (activeEl) movePillTo(activeEl)
    else setPill(p => ({ ...p, opacity: 0 }))
  }, [movePillTo])

  useEffect(() => { restorePill() }, [activePage, restorePill])

  useEffect(() => {
    window.addEventListener('resize', restorePill)
    return () => window.removeEventListener('resize', restorePill)
  }, [restorePill])

  const onNavMouseOver = e => {
    const item = e.target.closest('.nav-item')
    if (item && mainNavRef.current?.contains(item)) {
      if (item.classList.contains('nav-item--reg')) setHoveredNav('registrations')
      else if (item.classList.contains('nav-item--it')) setHoveredNav('it-services')
      else if (item.classList.contains('nav-item--market')) setHoveredNav('market')
      else if (item.classList.contains('nav-item--office')) setHoveredNav('office-restore')
      else if (item.classList.contains('nav-item--agreements')) setHoveredNav('agreements')
      else if (item.classList.contains('nav-item--vo')) setHoveredNav('virtual-office')
      else if (item.classList.contains('nav-item--estamp')) setHoveredNav('estamp')
    }
  }

  // Close search/drawer on route change
  const location = useLocation()
  useEffect(() => { setSearchOpen(false); setDrawerOpen(false) }, [location.pathname])

  // Prevent body scroll when search is open
  useEffect(() => {
    document.body.style.overflow = searchOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [searchOpen])

  // Keyboard shortcut: Ctrl+K / Cmd+K
  useEffect(() => {
    const handler = e => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') { e.preventDefault(); setSearchOpen(o => !o) }
    }
    document.addEventListener('keydown', handler)
    return () => document.removeEventListener('keydown', handler)
  }, [])

  useEffect(() => {
    const nav = navRef.current
    if (!nav) return
    const drops = nav.querySelectorAll('.nav-item[data-drop]')

    drops.forEach(d => {
      let t
      const btn = d.querySelector('button')
      const mega = d.querySelector('.mega')

      function positionMega() {
        if (!mega) return
        mega.style.left = ''; mega.style.right = ''; mega.style.transform = ''
        const isWide = mega.classList.contains('mp-mega')
        if (isWide) {
          const vw = window.innerWidth
          const mw = Math.min(mega.offsetWidth || 860, vw - 32)
          const rect = d.getBoundingClientRect()
          const cx = rect.left + rect.width / 2
          let l = cx - mw / 2
          if (l < 16) l = 16
          if (l + mw > vw - 16) l = vw - 16 - mw
          mega.style.left = (l - rect.left) + 'px'
        } else {
          const r = d.getBoundingClientRect()
          const mwn = mega ? mega.offsetWidth || 320 : 320
          if (r.left + mwn > window.innerWidth - 16) { mega.style.left = 'auto'; mega.style.right = '0' }
        }
      }

      const onEnter = () => { clearTimeout(t); drops.forEach(x => { if (x !== d) x.classList.remove('open') }); d.classList.add('open'); positionMega() }
      const onLeave = () => { t = setTimeout(() => d.classList.remove('open'), 140) }
      const onBtnClick = e => { e.preventDefault(); const o = d.classList.contains('open'); drops.forEach(x => x.classList.remove('open')); if (!o) { d.classList.add('open'); positionMega() } }

      d.addEventListener('mouseenter', onEnter)
      d.addEventListener('mouseleave', onLeave)
      btn && btn.addEventListener('click', onBtnClick)
      if (mega) { mega.addEventListener('mouseenter', () => clearTimeout(t)); mega.addEventListener('mouseleave', onLeave) }
    })

    const onDocClick = e => { if (!e.target.closest('.nav-item')) drops.forEach(x => x.classList.remove('open')) }
    document.addEventListener('click', onDocClick)

    nav.querySelectorAll('.mp-mega').forEach(mega => {
      const cats = mega.querySelectorAll('.mp-cat')
      const panels = mega.querySelectorAll('.mp-panel')
      const activate = key => {
        cats.forEach(c => c.classList.toggle('mp-cat--active', c.dataset.mpCat === key))
        panels.forEach(p => p.classList.toggle('mp-panel--active', p.dataset.mpPanel === key))
      }
      cats.forEach(c => {
        c.addEventListener('mouseenter', () => activate(c.dataset.mpCat))
        c.addEventListener('click', e => { e.preventDefault(); activate(c.dataset.mpCat) })
      })
    })

    return () => { document.removeEventListener('click', onDocClick) }
  }, [])

  const closeSearch = useCallback(() => setSearchOpen(false), [])

  // Subtle mouse-following glass highlight across the navbar surface
  const onHeaderMouseMove = e => {
    const el = navRef.current
    if (!el) return
    const r = el.getBoundingClientRect()
    el.style.setProperty('--mx', `${((e.clientX - r.left) / r.width * 100).toFixed(1)}%`)
    el.style.setProperty('--my', `${((e.clientY - r.top) / r.height * 100).toFixed(1)}%`)
  }
  const onHeaderMouseEnter = () => navRef.current?.classList.add('mouse-glow')
  const onHeaderMouseLeave = () => navRef.current?.classList.remove('mouse-glow')

  return (
    <>
      <style>{SEARCH_STYLES}</style>

      {searchOpen && <SearchOverlay onClose={closeSearch} />}

      <header
        className={`site-header${scrolled ? ' is-scrolled' : ''}`}
        ref={navRef}
        onMouseMove={onHeaderMouseMove}
        onMouseEnter={onHeaderMouseEnter}
        onMouseLeave={onHeaderMouseLeave}
      >
        <div className="header-in">
          <Link to="/" className="nav-logo-link" aria-label="LauncherDesk Home">
            <img src={logoImg} alt="LauncherDesk" className="nav-logo-img" />
          </Link>

          <nav className="main-nav" id="mainNav" ref={mainNavRef} onMouseOver={onNavMouseOver} onMouseLeave={() => setHoveredNav(null)}>
            <motion.div
              className={`nav-item${activePage === 'registrations' ? ' active' : ''} nav-item--reg`}
              data-drop="true"
              onMouseEnter={() => setHoveredNav('registrations')}
              animate={{ scale: hoveredNav === 'registrations' ? 1.03 : 1 }}
              transition={{ duration: 0.22, ease: "easeOut" }}
              style={{ position: 'relative' }}
            >
              {hoveredNav === 'registrations' && (
                <motion.div
                  layoutId="navHoverPill"
                  className="nav-hover-pill"
                  transition={{ type: "spring", stiffness: 450, damping: 32, mass: 0.6 }}
                  style={{
                    position: 'absolute',
                    inset: 0,
                    borderRadius: 999,
                    background: 'linear-gradient(135deg, #1E90FF 0%, #8B5CF6 100%)',
                    boxShadow: '0 4px 18px rgba(30, 144, 255, 0.40), 0 2px 10px rgba(139, 92, 246, 0.35)',
                    zIndex: 0,
                    pointerEvents: 'none'
                  }}
                />
              )}
              {activePage === 'registrations' && hoveredNav !== 'registrations' && (
                <div
                  className="nav-active-pill"
                  style={{
                    position: 'absolute',
                    inset: 0,
                    borderRadius: 999,
                    background: 'linear-gradient(135deg, #197AD9 0%, #764ED1 100%)',
                    boxShadow: '0 2px 10px rgba(25, 122, 217, 0.30)',
                    zIndex: 0,
                    pointerEvents: 'none'
                  }}
                />
              )}
              <button style={{ position: 'relative', zIndex: 1, color: (hoveredNav === 'registrations' || activePage === 'registrations') ? '#FFFFFF' : '#1E293B', transition: 'color 0.22s ease' }}>
                Start a Business <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d={I.chev} /></svg>
              </button>
              <MegaRegistrations />
            </motion.div>

            <motion.div
              className={`nav-item${activePage === 'it-services' ? ' active' : ''} nav-item--wide nav-item--it`}
              data-drop="true"
              onMouseEnter={() => setHoveredNav('it-services')}
              animate={{ scale: hoveredNav === 'it-services' ? 1.03 : 1 }}
              transition={{ duration: 0.22, ease: "easeOut" }}
              style={{ position: 'relative' }}
            >
              {hoveredNav === 'it-services' && (
                <motion.div
                  layoutId="navHoverPill"
                  className="nav-hover-pill"
                  transition={{ type: "spring", stiffness: 450, damping: 32, mass: 0.6 }}
                  style={{
                    position: 'absolute',
                    inset: 0,
                    borderRadius: 999,
                    background: 'linear-gradient(135deg, #1E90FF 0%, #8B5CF6 100%)',
                    boxShadow: '0 4px 18px rgba(30, 144, 255, 0.40), 0 2px 10px rgba(139, 92, 246, 0.35)',
                    zIndex: 0,
                    pointerEvents: 'none'
                  }}
                />
              )}
              {activePage === 'it-services' && hoveredNav !== 'it-services' && (
                <div
                  className="nav-active-pill"
                  style={{
                    position: 'absolute',
                    inset: 0,
                    borderRadius: 999,
                    background: 'linear-gradient(135deg, #197AD9 0%, #764ED1 100%)',
                    boxShadow: '0 2px 10px rgba(25, 122, 217, 0.30)',
                    zIndex: 0,
                    pointerEvents: 'none'
                  }}
                />
              )}
              <button style={{ position: 'relative', zIndex: 1, color: (hoveredNav === 'it-services' || activePage === 'it-services') ? '#FFFFFF' : '#1E293B', transition: 'color 0.22s ease' }}>
                IT Services <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d={I.chev} /></svg>
              </button>
              <MegaIT />
            </motion.div>

            <motion.div
              className={`nav-item${activePage === 'market' ? ' active' : ''} nav-item--market`}
              data-drop="true"
              onMouseEnter={() => setHoveredNav('market')}
              animate={{ scale: hoveredNav === 'market' ? 1.03 : 1 }}
              transition={{ duration: 0.22, ease: "easeOut" }}
              style={{ position: 'relative' }}
            >
              {hoveredNav === 'market' && (
                <motion.div
                  layoutId="navHoverPill"
                  className="nav-hover-pill"
                  transition={{ type: "spring", stiffness: 450, damping: 32, mass: 0.6 }}
                  style={{
                    position: 'absolute',
                    inset: 0,
                    borderRadius: 999,
                    background: 'linear-gradient(135deg, #1E90FF 0%, #8B5CF6 100%)',
                    boxShadow: '0 4px 18px rgba(30, 144, 255, 0.40), 0 2px 10px rgba(139, 92, 246, 0.35)',
                    zIndex: 0,
                    pointerEvents: 'none'
                  }}
                />
              )}
              {activePage === 'market' && hoveredNav !== 'market' && (
                <div
                  className="nav-active-pill"
                  style={{
                    position: 'absolute',
                    inset: 0,
                    borderRadius: 999,
                    background: 'linear-gradient(135deg, #197AD9 0%, #764ED1 100%)',
                    boxShadow: '0 2px 10px rgba(25, 122, 217, 0.30)',
                    zIndex: 0,
                    pointerEvents: 'none'
                  }}
                />
              )}
              <button style={{ position: 'relative', zIndex: 1, color: (hoveredNav === 'market' || activePage === 'market') ? '#FFFFFF' : '#1E293B', transition: 'color 0.22s ease' }}>
                Marketplace <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d={I.chev} /></svg>
              </button>
              <MegaMarket />
            </motion.div>

            <motion.div
              className={`nav-item${activePage === 'office-restore' ? ' active' : ''} nav-item--office`}
              data-drop="true"
              onMouseEnter={() => setHoveredNav('office-restore')}
              animate={{ scale: hoveredNav === 'office-restore' ? 1.03 : 1 }}
              transition={{ duration: 0.22, ease: "easeOut" }}
              style={{ position: 'relative' }}
            >
              {hoveredNav === 'office-restore' && (
                <motion.div
                  layoutId="navHoverPill"
                  className="nav-hover-pill"
                  transition={{ type: "spring", stiffness: 450, damping: 32, mass: 0.6 }}
                  style={{
                    position: 'absolute',
                    inset: 0,
                    borderRadius: 999,
                    background: 'linear-gradient(135deg, #1E90FF 0%, #8B5CF6 100%)',
                    boxShadow: '0 4px 18px rgba(30, 144, 255, 0.40), 0 2px 10px rgba(139, 92, 246, 0.35)',
                    zIndex: 0,
                    pointerEvents: 'none'
                  }}
                />
              )}
              {activePage === 'office-restore' && hoveredNav !== 'office-restore' && (
                <div
                  className="nav-active-pill"
                  style={{
                    position: 'absolute',
                    inset: 0,
                    borderRadius: 999,
                    background: 'linear-gradient(135deg, #197AD9 0%, #764ED1 100%)',
                    boxShadow: '0 2px 10px rgba(25, 122, 217, 0.30)',
                    zIndex: 0,
                    pointerEvents: 'none'
                  }}
                />
              )}
              <button style={{ position: 'relative', zIndex: 1, color: (hoveredNav === 'office-restore' || activePage === 'office-restore') ? '#FFFFFF' : '#1E293B', transition: 'color 0.22s ease' }}>
                Office Setup <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d={I.chev} /></svg>
              </button>
              <div className="mega" style={{ minWidth: 300, padding: '8px 0' }}>
                <div style={{ padding: '6px 8px' }}>
                  <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: '.12em', textTransform: 'uppercase', color: 'var(--text-3)', padding: '4px 10px 8px' }}>Office Setup</div>
                  <SvcLink href="/office-restore" title="Office Furniture" desc="Custom furniture manufactured & installed" />
                  <SvcLink href="/office-restore/individual" title="Private Office" desc="Rent a furnished private office in Bangalore" />
                  <SvcLink href="/office-restore/coworking" title="Co-working" desc="Hot desks, cabins & meeting rooms" />
                </div>
              </div>
            </motion.div>

            <motion.div
              className={`nav-item${activePage === 'agreements' ? ' active' : ''} nav-item--wide nav-item--agreements`}
              data-drop="true"
              onMouseEnter={() => setHoveredNav('agreements')}
              animate={{ scale: hoveredNav === 'agreements' ? 1.03 : 1 }}
              transition={{ duration: 0.22, ease: "easeOut" }}
              style={{ position: 'relative' }}
            >
              {hoveredNav === 'agreements' && (
                <motion.div
                  layoutId="navHoverPill"
                  className="nav-hover-pill"
                  transition={{ type: "spring", stiffness: 450, damping: 32, mass: 0.6 }}
                  style={{
                    position: 'absolute',
                    inset: 0,
                    borderRadius: 999,
                    background: 'linear-gradient(135deg, #1E90FF 0%, #8B5CF6 100%)',
                    boxShadow: '0 4px 18px rgba(30, 144, 255, 0.40), 0 2px 10px rgba(139, 92, 246, 0.35)',
                    zIndex: 0,
                    pointerEvents: 'none'
                  }}
                />
              )}
              {activePage === 'agreements' && hoveredNav !== 'agreements' && (
                <div
                  className="nav-active-pill"
                  style={{
                    position: 'absolute',
                    inset: 0,
                    borderRadius: 999,
                    background: 'linear-gradient(135deg, #197AD9 0%, #764ED1 100%)',
                    boxShadow: '0 2px 10px rgba(25, 122, 217, 0.30)',
                    zIndex: 0,
                    pointerEvents: 'none'
                  }}
                />
              )}
              <button style={{ position: 'relative', zIndex: 1, color: (hoveredNav === 'agreements' || activePage === 'agreements') ? '#FFFFFF' : '#1E293B', transition: 'color 0.22s ease' }}>
                Agreements <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d={I.chev} /></svg>
              </button>
              <div className="mega" style={{ minWidth: 640, padding: '18px 20px' }}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 18 }}>
                  <div>
                    <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: '.12em', textTransform: 'uppercase', color: 'var(--text-3)', padding: '4px 10px 8px' }}>Property &amp; Land</div>
                    <SvcLink href="/agreements/rent-lease-agreement" title="Rent / Lease Agreement" />
                    <SvcLink href="/agreements/agreement-to-sell" title="Agreement to Sell" />
                    <SvcLink href="/agreements/sale-deed" title="Sale Deed" />
                    <SvcLink href="/agreements/gift-deed" title="Gift Deed" />
                  </div>
                  <div>
                    <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: '.12em', textTransform: 'uppercase', color: 'var(--text-3)', padding: '4px 10px 8px' }}>Business Agreements</div>
                    <SvcLink href="/agreements/partnership-llp-deed" title="Partnership / LLP Deed" />
                    <SvcLink href="/agreements/franchise-agreement" title="Franchise Agreement" />
                    <SvcLink href="/agreements/joint-venture-agreement" title="Joint Venture Agreement" />
                    <SvcLink href="/agreements/vendor-supply-agreement" title="Vendor / Supply Agreement" />
                  </div>
                  <div>
                    <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: '.12em', textTransform: 'uppercase', color: 'var(--text-3)', padding: '4px 10px 8px' }}>Personal &amp; Investment</div>
                    <SvcLink href="/agreements/loan-agreement" title="Loan Agreement" />
                    <SvcLink href="/agreements/non-disclosure-agreement" title="Non-Disclosure Agreement" />
                    <SvcLink href="/agreements/shareholder-agreement" title="Shareholder Agreement" />
                    <SvcLink href="/agreements/vehicle-sale-agreement" title="Vehicle Sale Agreement" />
                  </div>
                </div>
                <div style={{ borderTop: '1px solid var(--line)', marginTop: 12, paddingTop: 10, paddingLeft: 10 }}>
                  <SvcLink href="/agreements" title="View all Deeds & Agreements" desc="Browse every document type" />
                </div>
              </div>
            </motion.div>

            <motion.div
              className={`nav-item${activePage === 'virtual-office' ? ' active' : ''} nav-item--vo`}
              onMouseEnter={() => setHoveredNav('virtual-office')}
              animate={{ scale: hoveredNav === 'virtual-office' ? 1.03 : 1 }}
              transition={{ duration: 0.22, ease: "easeOut" }}
              style={{ position: 'relative' }}
            >
              {hoveredNav === 'virtual-office' && (
                <motion.div
                  layoutId="navHoverPill"
                  className="nav-hover-pill"
                  transition={{ type: "spring", stiffness: 450, damping: 32, mass: 0.6 }}
                  style={{
                    position: 'absolute',
                    inset: 0,
                    borderRadius: 999,
                    background: 'linear-gradient(135deg, #1E90FF 0%, #8B5CF6 100%)',
                    boxShadow: '0 4px 18px rgba(30, 144, 255, 0.40), 0 2px 10px rgba(139, 92, 246, 0.35)',
                    zIndex: 0,
                    pointerEvents: 'none'
                  }}
                />
              )}
              {activePage === 'virtual-office' && hoveredNav !== 'virtual-office' && (
                <div
                  className="nav-active-pill"
                  style={{
                    position: 'absolute',
                    inset: 0,
                    borderRadius: 999,
                    background: 'linear-gradient(135deg, #197AD9 0%, #764ED1 100%)',
                    boxShadow: '0 2px 10px rgba(25, 122, 217, 0.30)',
                    zIndex: 0,
                    pointerEvents: 'none'
                  }}
                />
              )}
              <a
                href="/virtual-office"
                className="nav-restore"
                style={{
                  position: 'relative',
                  zIndex: 1,
                  color: (hoveredNav === 'virtual-office' || activePage === 'virtual-office') ? '#FFFFFF' : '#1E293B',
                  transition: 'color 0.22s ease'
                }}
              >
                Virtual Office
              </a>
            </motion.div>

            <motion.div
              className={`nav-item${activePage === 'estamp' ? ' active' : ''} nav-item--estamp`}
              onMouseEnter={() => setHoveredNav('estamp')}
              animate={{ scale: hoveredNav === 'estamp' ? 1.03 : 1 }}
              transition={{ duration: 0.22, ease: "easeOut" }}
              style={{ position: 'relative' }}
            >
              {hoveredNav === 'estamp' && (
                <motion.div
                  layoutId="navHoverPill"
                  className="nav-hover-pill"
                  transition={{ type: "spring", stiffness: 450, damping: 32, mass: 0.6 }}
                  style={{
                    position: 'absolute',
                    inset: 0,
                    borderRadius: 999,
                    background: 'linear-gradient(135deg, #1E90FF 0%, #8B5CF6 100%)',
                    boxShadow: '0 4px 18px rgba(30, 144, 255, 0.40), 0 2px 10px rgba(139, 92, 246, 0.35)',
                    zIndex: 0,
                    pointerEvents: 'none'
                  }}
                />
              )}
              {activePage === 'estamp' && hoveredNav !== 'estamp' && (
                <div
                  className="nav-active-pill"
                  style={{
                    position: 'absolute',
                    inset: 0,
                    borderRadius: 999,
                    background: 'linear-gradient(135deg, #197AD9 0%, #764ED1 100%)',
                    boxShadow: '0 2px 10px rgba(25, 122, 217, 0.30)',
                    zIndex: 0,
                    pointerEvents: 'none'
                  }}
                />
              )}
              <a
                href="/estamp"
                className="nav-restore"
                style={{
                  position: 'relative',
                  zIndex: 1,
                  color: (hoveredNav === 'estamp' || activePage === 'estamp') ? '#FFFFFF' : '#1E293B',
                  transition: 'color 0.22s ease'
                }}
              >
                E-Stamp
              </a>
            </motion.div>
          </nav>

          <div className="header-cta">
            {/* ── Search button ── */}
            <button
              className="ld-search-btn"
              onClick={() => setSearchOpen(true)}
              aria-label="Search services (Ctrl+K)"
              title="Search (Ctrl+K)"
            >
              <svg viewBox="0 0 24 24" width={17} height={17} fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round"><circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" /></svg>
            </button>

            <LoginDropdown />
            {!isAnyLoggedIn && (
              <a
                className="btn btn-primary btn-sm hide-mobile nav-get-started-btn"
                href="/services#finder"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 7,
                  borderRadius: 999,
                  padding: '0 20px',
                  height: 38,
                  fontSize: 13.5,
                  fontWeight: 700,
                  whiteSpace: 'nowrap',
                  flexShrink: 0,
                  background: 'linear-gradient(135deg, #1E90FF 0%, #8B5CF6 100%)',
                  color: '#FFFFFF',
                  boxShadow: '0 4px 18px rgba(30,144,255,0.38), 0 0 12px rgba(139,92,246,0.22)',
                  border: 'none',
                  textDecoration: 'none',
                  transition: 'all 0.22s cubic-bezier(0.16, 1, 0.3, 1)'
                }}
              >
                <span>Get Started</span>
                <svg className="nav-arrow-icon" viewBox="0 0 24 24" width={14} height={14} fill="none" stroke="currentColor" strokeWidth={2.5}>
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </a>
            )}
            <button className="burger" aria-label="Open menu" aria-expanded={drawerOpen} onClick={() => setDrawerOpen(true)}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d={I.list} /></svg>
            </button>
          </div>
        </div>
      </header>

      <MobileDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} />
    </>
  )
}