import TopicArt from './TopicArt'
import usePaymentAvailability from './usePaymentAvailability'
import { useEffect, useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useUserAuth } from '../context/UserAuthContext'
import SEO, { serviceSchema, breadcrumbSchema, faqSchema } from './SEO'
import RegistrationPricingPlans from './RegistrationPricingPlans'
import TrademarkCheckoutModal from './TrademarkCheckoutModal'
import { REGISTRATION_PLANS, GOVT_FEE_BREAKDOWN } from '../data/registrationPlans'
import StickyServiceCta from './trust/StickyServiceCta'
import WhyChooseGrid from './trust/WhyChooseGrid'
import ContextualCta from './trust/ContextualCta'
import { CTA_EVENTS } from '../data/cta'
import { openRazorpayCheckout } from '../lib/razorpay'
import { API_BASE } from '../config/api'
const CHEV = 'm9 18 6-6-6-6'
const ARROW = 'M5 12h14M13 6l6 6-6 6'
const CHECK = 'M20 6 9 17l-5-5'
const WA_PATH = 'M16 2C8.268 2 2 8.268 2 16c0 2.434.658 4.714 1.806 6.68L2 30l7.52-1.774A13.93 13.93 0 0 0 16 30c7.732 0 14-6.268 14-14S23.732 2 16 2zm0 25.5a11.43 11.43 0 0 1-5.834-1.598l-.418-.248-4.333 1.022 1.044-4.224-.272-.434A11.46 11.46 0 0 1 4.5 16C4.5 9.648 9.648 4.5 16 4.5S27.5 9.648 27.5 16 22.352 27.5 16 27.5zm6.29-8.574c-.345-.172-2.04-1.006-2.355-1.12-.316-.115-.546-.172-.776.172-.23.345-.89 1.12-1.09 1.35-.2.23-.4.258-.746.086-.345-.172-1.458-.537-2.776-1.712-1.026-.916-1.719-2.047-1.92-2.392-.2-.345-.02-.532.15-.703.155-.155.345-.4.518-.603.172-.2.23-.345.345-.574.115-.23.058-.432-.029-.603-.086-.172-.776-1.87-1.063-2.56-.28-.673-.563-.581-.776-.592l-.66-.012c-.23 0-.603.086-.918.432s-1.205 1.178-1.205 2.873 1.233 3.333 1.405 3.563c.172.23 2.427 3.706 5.878 5.196.822.355 1.463.567 1.963.726.824.263 1.574.226 2.167.137.661-.099 2.04-.834 2.327-1.638.287-.805.287-1.494.2-1.638-.086-.144-.316-.23-.66-.4z'

function ChevSvg() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ width: 14, height: 14 }} aria-hidden="true"><path d={CHEV} /></svg>
}

function Toc({ items }) {
  const [activeHref, setActiveHref] = useState(items[0]?.href || '')
  useEffect(() => {
    const secs = items.map(item => document.querySelector(item.href)).filter(Boolean)
    if (!secs.length) return
    const io = new IntersectionObserver(entries => {
      entries.forEach(en => { if (en.isIntersecting) setActiveHref(`#${en.target.id}`) })
    }, { rootMargin: '-20% 0px -70% 0px' })
    secs.forEach(s => io.observe(s))
    return () => io.disconnect()
  }, [items])
  return (
    <nav className="toc" aria-label="On this page">
      <h2>On this page</h2>
      {items.filter(i => i.href !== '#pricing').map(item => (
        <a key={item.href} href={item.href} className={activeHref === item.href ? 'active' : ''} aria-current={activeHref === item.href ? 'true' : undefined}>
          {item.label}
        </a>
      ))}
    </nav>
  )
}

/* ── Section renderer — each section type gets its own visual treatment ── */
function SectionContent({ id, data }) {
  if (!data) return null
  if (id === 'pricing') return null   // pricing table removed

  /* ── OVERVIEW — clean prose without vertical timeline/accent lines ── */
  if (data.content) return (
    <section id={id} style={{ marginBottom: 48 }}>
      <SectionHeading>{data.heading}</SectionHeading>
      <div style={{
        color: 'var(--copy)', fontSize: 15.5, lineHeight: 1.8,
      }} dangerouslySetInnerHTML={{ __html: data.content }} />
    </section>
  )

  /* ── BULLET LIST sections (who, benefits, eligibility, included, classes) ── */
  if (data.items) return (
    <section id={id} style={{ marginBottom: 48 }}>
      <SectionHeading>{data.heading}</SectionHeading>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {data.items.slice(0, 6).map((item, i) => (
          <div key={i} className="svc-numbered-row">
            <span className="svc-number">{i + 1}</span>
            <span style={{ fontSize: 14.5, lineHeight: 1.6, color: 'var(--ink)' }}
              dangerouslySetInnerHTML={{ __html: item }} />
          </div>
        ))}
      </div>
      {data.extra && <div style={{ marginTop: 16, fontSize: 14, color: 'var(--text-2)' }} dangerouslySetInnerHTML={{ __html: data.extra }} />}
    </section>
  )

  /* ── PROCESS (steps) — clean cards without decorative vertical lines ── */
  if (data.steps) return (
    <section id={id} style={{ marginBottom: 48 }}>
      <SectionHeading>{data.heading}</SectionHeading>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {data.steps.slice(0, 6).map((step, i) => (
          <div key={i} className="svc-numbered-row svc-process-row">
            <span className="svc-number">{i + 1}</span>
            <div style={{ flex: 1 }}>
              <strong style={{ fontSize: 15.5, fontWeight: 700, color: 'var(--ink)', display: 'block', marginBottom: 4 }}>
                {step.title}
              </strong>
              <p style={{ fontSize: 14, color: 'var(--text-2)', lineHeight: 1.65, margin: 0 }}>
                {step.body}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )

  /* ── COMPARE table (Pvt Ltd vs LLP etc.) ── */
  if (data.tableHtml) return (
    <section id={id} style={{ marginBottom: 48 }}>
      <SectionHeading>{data.heading}</SectionHeading>
      <div style={{
        background: 'white', borderRadius: 14, overflow: 'hidden',
        border: '1px solid var(--edge)',
        boxShadow: 'var(--lift)',
        backdropFilter: 'blur(20px)',
      }} dangerouslySetInnerHTML={{ __html: data.tableHtml }} />
    </section>
  )

  /* pricing rows — removed, return null */
  if (data.rows) return null

  return null
}

/* ── Shared section heading with animated underline ── */
function SectionHeading({ children }) {
  return (
    <h2 style={{
      fontSize: 'clamp(20px,2.4vw,27px)', fontWeight: 800,
      letterSpacing: '-.02em', color: 'var(--ink)',
      marginBottom: 20, paddingBottom: 12,
      borderBottom: '2px solid var(--edge)',
      position: 'relative',
    }}>
      {children}
      <span style={{
        position: 'absolute', left: 0, bottom: -2,
        width: 40, height: 2,
        background: 'linear-gradient(90deg, #1E6FFB, #38BDF8)',
        borderRadius: 2, display: 'block',
      }} aria-hidden="true" />
    </h2>
  )
}

/* ── FAQ Item Component with full row hover micro-interaction ── */
function FaqItemRow({ item, index, isOpen, onToggle }) {
  const [isHovered, setIsHovered] = useState(false)
  const answerId = `faq-answer-${index}`
  const btnId = `faq-btn-${index}`

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        background: isOpen
          ? 'rgba(30, 111, 251, 0.14)'
          : isHovered
            ? 'var(--paper)'
            : 'white',
        borderRadius: 14,
        border: `1.5px solid ${
          isOpen
            ? 'rgba(56, 189, 248, 0.55)'
            : isHovered
              ? 'rgba(56, 189, 248, 0.35)'
              : 'rgba(255, 255, 255, 0.10)'
        }`,
        boxShadow: isOpen || isHovered ? 'var(--lift)' : 'none',
        overflow: 'hidden',
        transition: 'background-color var(--feedback), border-color var(--feedback), box-shadow var(--feedback)',
        cursor: 'pointer',
      }}
    >
      <button
        id={btnId}
        type="button"
        aria-expanded={isOpen}
        aria-controls={answerId}
        onClick={onToggle}
        style={{
          width: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 16,
          padding: '18px 20px',
          cursor: 'pointer',
          background: 'transparent',
          border: 'none',
          textAlign: 'left',
          fontFamily: 'inherit',
          outline: 'none',
        }}
      >
        <span
          style={{
            fontSize: 15.5,
            fontWeight: 700,
            color: isOpen || isHovered ? 'var(--action)' : 'var(--ink)',
            lineHeight: 1.4,
            transition: 'color 0.25s ease',
          }}
        >
          {item.q}
        </span>
        <span
          style={{
            width: 32,
            height: 32,
            borderRadius: '50%',
            flexShrink: 0,
            background: isOpen
              ? 'var(--action)'
              : isHovered
                ? 'rgba(30, 111, 251, 0.25)'
                : 'rgba(255, 255, 255, 0.08)',
            border: `1.5px solid ${
              isOpen
                ? '#38BDF8'
                : isHovered
                  ? 'rgba(56, 189, 248, 0.45)'
                  : 'rgba(255, 255, 255, 0.15)'
            }`,
            boxShadow: isOpen
              ? '0 0 12px rgba(30, 111, 251, 0.45)'
              : isHovered
                ? '0 0 10px rgba(30, 111, 251, 0.25)'
                : 'none',
            display: 'grid',
            placeItems: 'center',
            transform: isOpen
              ? 'rotate(45deg)'
              : isHovered
                ? 'rotate(15deg) scale(1.08)'
                : 'rotate(0deg) scale(1)',
            transition:
              'transform 0.28s cubic-bezier(0.16, 1, 0.3, 1), background 0.25s, border-color 0.25s, box-shadow 0.25s',
          }}
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke={isOpen ? '#FFFFFF' : isHovered ? 'var(--pressed)' : 'var(--blue)'}
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            style={{ width: 14, height: 14, transition: 'stroke 0.25s ease' }}
          >
            <path d="M12 5v14M5 12h14" />
          </svg>
        </span>
      </button>
      <div
        id={answerId}
        role="region"
        aria-labelledby={btnId}
        hidden={!isOpen}
        style={{
          display: isOpen ? 'block' : 'none',
          padding: '0 20px 20px',
          animation: 'fadeIn .25s ease',
        }}
      >
        <p
          style={{
            color: 'var(--copy)',
            fontSize: 14.5,
            lineHeight: 1.75,
            margin: 0,
          }}
          dangerouslySetInnerHTML={{ __html: item.a }}
        />
      </div>
    </div>
  )
}

function FaqSection({ data }) {
  const [openIdx, setOpenIdx] = useState(null)
  const [showAll, setShowAll] = useState(false)
  if (!data) return null
  const items = showAll ? data.items : data.items.slice(0, 4)
  const hasMore = data.items.length > 4
  const toggle = i => setOpenIdx(prev => prev === i ? null : i)
  return (
    <section id="faq" style={{ marginBottom: 48 }}>
      <SectionHeading>{data.heading}</SectionHeading>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {items.map((item, i) => (
          <FaqItemRow
            key={i}
            item={item}
            index={i}
            isOpen={openIdx === i}
            onToggle={() => toggle(i)}
          />
        ))}
      </div>
      {hasMore && !showAll && (
        <div style={{ textAlign: 'center', marginTop: 20 }}>
          <button onClick={() => setShowAll(true)} style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            padding: '0 24px', height: 44, borderRadius: 9,
            background: 'var(--blue)', color: '#fff', fontWeight: 700,
            fontSize: 14, border: 'none', cursor: 'pointer',
            boxShadow: '0 4px 14px rgba(29,111,224,.3)', fontFamily: 'inherit',
          }}>
            View more FAQs
            <svg viewBox="0 0 24 24" width={14} height={14} fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
          </button>
        </div>
      )}
    </section>
  )
}

function RelatedServices({ items }) {
  return (
    <section className="service-links" aria-label="Related services">
      <div className="wrap">
        <h2>Related services</h2>
        <div className="service-links-grid">
          {items.map(item => (
            <Link key={item.href} to={item.href}>
              <strong>{item.label}</strong><span aria-hidden="true">→</span>
              {item.note && <small>{item.note}</small>}
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

const STATES = ['Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh', 'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand', 'Karnataka', 'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram', 'Nagaland', 'Odisha', 'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu', 'Telangana', 'Tripura', 'Uttar Pradesh', 'Uttarakhand', 'West Bengal', 'Andaman and Nicobar Islands', 'Chandigarh', 'Dadra and Nagar Haveli and Daman and Diu', 'Delhi', 'Jammu and Kashmir', 'Ladakh', 'Lakshadweep', 'Puducherry']

function QuoteForm({ svc }) {
  const [form, setForm] = useState({ name: '', mobile: '', email: '', state: '', info: '' })
  const [loading, setLoading] = useState(false)
  const [done, setDone] = useState(false)
  const [err, setErr] = useState('')
  const set = k => e => setForm(f => ({ ...f, [k]: e.target.value }))
  const inp = { border: '1px solid var(--control-edge)', borderRadius: 8, padding: '0 12px', fontSize: 13.5, color: 'var(--ink)', outline: 'none', fontFamily: 'inherit', background: 'white', width: '100%', height: 38, boxSizing: 'border-box' }
  const lbl = { fontSize: 12, fontWeight: 600, color: 'var(--copy)', display: 'block', marginBottom: 4 }

  async function handleSubmit(e) {
    e.preventDefault()
    if (!form.name.trim() || !form.mobile.trim() || !form.email.trim() || !form.state) { setErr('Please fill all required fields.'); return }
    if (!/^\+?[0-9\s\-()·]{10,15}$/.test(form.mobile.trim())) { setErr('Please enter a valid mobile number.'); return }
    setLoading(true); setErr('')
    const slug = svc.slug || window.location.pathname.split('/').filter(Boolean).pop() || 'general'
    try {
      const res = await fetch(`${API_BASE}/quotes`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name: form.name.trim(), email: form.email.trim(), mobile: form.mobile.trim(), state: form.state, serviceSlug: slug, serviceTitle: svc.title || '', businessType: '', additionalInfo: form.info.trim() }) })
      const data = await res.json()
      if (!res.ok) throw new Error(data.message || 'Submission failed')
      setDone(true)
    } catch (e) { setErr(e.message || 'Something went wrong. Please try again.') }
    finally { setLoading(false) }
  }

  if (done) return (
    <div style={{ background: 'rgba(34, 197, 94, 0.1)', border: '1px solid rgba(34, 197, 94, 0.3)', borderRadius: 12, padding: '20px 18px', textAlign: 'center' }} role="status">
      <svg viewBox="0 0 24 24" fill="none" stroke="var(--success-text)" strokeWidth="2" style={{ width: 36, height: 36, margin: '0 auto 10px' }} aria-hidden="true"><path d="M9 11l3 3L22 4M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" /></svg>
      <div style={{ fontWeight: 700, color: 'var(--success-text)', fontSize: 15, marginBottom: 4 }}>Request received!</div>
      <div style={{ fontSize: 13, color: 'var(--success-text)' }}>Our expert will contact you within one business day.</div>
    </div>
  )

  return (
    <div style={{ background: 'white', border: '1px solid var(--edge)', backdropFilter: 'blur(16px)', WebkitBackdropFilter: 'blur(16px)', borderRadius: 14, padding: '20px 18px', boxShadow: 'var(--lift)' }}>
      <div style={{ fontSize: 14, fontWeight: 800, color: 'var(--ink)', marginBottom: 4 }}>Get an exact quote</div>
      <div style={{ fontSize: 12.5, color: 'var(--copy)', marginBottom: 16 }}>Free consultation · No commitment</div>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 11 }} noValidate>
        <div><label htmlFor="qf-name" style={lbl}>Full Name *</label><input id="qf-name" style={inp} value={form.name} onChange={set('name')} placeholder="Your name" required aria-required="true" /></div>
        <div><label htmlFor="qf-mobile" style={lbl}>Mobile *</label><input id="qf-mobile" style={inp} type="tel" value={form.mobile} onChange={set('mobile')} placeholder="+91 98765 43210" required aria-required="true" /></div>
        <div><label htmlFor="qf-email" style={lbl}>Email *</label><input id="qf-email" style={inp} type="email" value={form.email} onChange={set('email')} placeholder="you@example.com" required aria-required="true" /></div>
        <div>
          <label htmlFor="qf-state" style={lbl}>State *</label>
          <select id="qf-state" style={{ ...inp, height: 38, cursor: 'pointer' }} value={form.state} onChange={set('state')} required aria-required="true">
            <option value="" style={{ background: 'white', color: 'var(--ink)' }}>Select state…</option>
            {STATES.map(s => <option key={s} value={s} style={{ background: 'white', color: 'var(--ink)' }}>{s}</option>)}
          </select>
        </div>
        <div><label htmlFor="qf-info" style={lbl}>Additional info <span style={{ fontWeight: 400 }}>(optional)</span></label><textarea id="qf-info" style={{ ...inp, height: 64, padding: '8px 12px', resize: 'vertical' }} value={form.info} onChange={set('info')} placeholder="Anything we should know?" /></div>
        {err && <div role="alert" style={{ color: '#a51a12', fontSize: 12.5, background: 'rgba(239, 68, 68, 0.12)', border: '1px solid rgba(239, 68, 68, 0.3)', borderRadius: 6, padding: '8px 10px' }}>{err}</div>}
        <button type="submit" disabled={loading} aria-busy={loading} style={{ height: 42, borderRadius: 9, background: 'var(--action)', color: '#fff', fontWeight: 700, fontSize: 14, border: 'none', cursor: loading ? 'not-allowed' : 'pointer', opacity: 1, fontFamily: 'inherit', boxShadow: '0 4px 14px rgba(30, 111, 251, 0.35)' }}>
          {loading ? 'Sending…' : 'Request Quote →'}
        </button>
        <p style={{ fontSize: 11, color: 'var(--copy)', textAlign: 'center', margin: 0 }}>
          By submitting, you agree to our <Link to="/legal/privacy" style={{ color: 'var(--action)', textDecoration: 'underline' }}>Privacy Policy</Link>.
        </p>
      </form>
    </div>
  )
}

function BuyNowButton({ svc, priceCard }) {
  const { isLoggedIn, token } = useUserAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [loading, setLoading] = useState(false)
  const [msg, setMsg] = useState('')

  const rawPrice = priceCard?.price || ''
  const numericPrice = parseFloat(rawPrice.replace(/[₹,*]/g, ''))
  const hasPrice = !isNaN(numericPrice) && numericPrice > 0

  const payEnabled = usePaymentAvailability(hasPrice)
  const waiting = loading || (isLoggedIn && payEnabled === null)

  if (!hasPrice) return null

  const btnLabel = loading ? 'Processing…' : isLoggedIn ? `Pay ₹${numericPrice.toLocaleString('en-IN')} →` : 'Login to Pay'

  async function handleBuy() {
    if (waiting) return
    if (!isLoggedIn) { navigate('/user/login', { state: { from: location.pathname, tab: 'login' } }); return }
    if (payEnabled === null) return
    if (!payEnabled) { navigate('/company/contact'); return }
    setLoading(true); setMsg('')
    // Routed through the shared openRazorpayCheckout() helper (lib/razorpay.js)
    // instead of a second, hand-rolled copy of the same flow — the duplicate
    // that used to live here never detected a mobile network/ad-blocker
    // silently blocking checkout.razorpay.com (common on Indian carrier
    // networks), so `await new Promise(...)` on the script tag's `onload`
    // would resolve but `window.Razorpay` was never actually defined,
    // leaving the button stuck on "Processing…" forever with no error. The
    // shared helper already guards against exactly this.
    await openRazorpayCheckout({ amount: numericPrice, serviceSlug: svc.slug || '', serviceTitle: svc.title, token, onSuccess: setMsg, onError: setMsg })
    setLoading(false)
  }

  const isSuccess = msg.startsWith('✅'), isFail = msg.startsWith('❌')
  return (
    <div style={{ marginTop: 10 }}>
      <button onClick={handleBuy} disabled={waiting} aria-busy={waiting} style={{ display: 'block', width: '100%', textAlign: 'center', padding: '12px', borderRadius: 10, background: loading ? 'var(--copy)' : 'var(--action)', color: '#fff', fontWeight: 700, fontSize: 14, border: '1px solid var(--edge)', cursor: loading ? 'not-allowed' : 'pointer', fontFamily: 'inherit', transition: 'background .15s' }}>
        {btnLabel}
      </button>
      {msg && <div role="status" aria-live="polite" style={{ marginTop: 10, padding: '10px 12px', borderRadius: 8, background: isSuccess ? '#DCFCE7' : isFail ? '#FEF2F2' : '#FEF9C3', border: `1px solid ${isSuccess ? '#BBF7D0' : isFail ? '#FECACA' : '#FDE68A'}`, fontSize: 12.5, color: isSuccess ? '#166534' : isFail ? '#DC2626' : '#854D0E', lineHeight: 1.5 }}>{msg}</div>}
    </div>
  )
}

const REGISTRATION_SLUGS = new Set(['private-limited-company-registration', 'llp-registration', 'opc-registration', 'partnership-registration', 'startup-india-dpiit', 'msme-registration', 'iso-certification', 'gst-registration', 'fssai-registration', 'trademark-registration', 'trademark-objection', 'patent-registration', 'copyright-registration', 'ip-trademark-management', 'roc-compliance', 'income-tax-filing', 'uae-business-setup'])

function isRegistrationService(svc) {
  if (!svc) return false
  if (REGISTRATION_SLUGS.has(svc.slug)) return true
  const eyebrow = (svc.eyebrow || '').toLowerCase()
  const crumb = (svc.crumbCategory || '').toLowerCase()
  const title = (svc.title || '').toLowerCase()
  if (eyebrow.includes('start your business') || eyebrow.includes('registrations') || eyebrow.includes('ipr & trademark') || eyebrow.includes('certifications')) return true
  if (crumb.includes('start your business') || crumb.includes('registrations') || crumb.includes('legal & ip') || crumb.includes('ipr & trademark')) return true
  if (title.includes('registration') || title.includes('incorporation') || title.includes('trademark') || title.includes('patent') || title.includes('copyright')) return true
  return false
}

const IT_SLUGS = new Set([
  'website-development',
  'static-website',
  'dynamic-website',
  'ecommerce-website',
  'business-email-hosting',
  'software-saas-development',
  'mobile-app-development',
  'whatsapp-chatbot',
  'ai-voice-agent',
  'sms-blasting',
  'email-blasting',
  'ai-powered-crm',
  'business-automation',
  'hrms',
])

function isITService(svc) {
  if (!svc) return false
  if (IT_SLUGS.has(svc.slug)) return true
  const eyebrow = (svc.eyebrow || '').toLowerCase()
  const crumb = (svc.crumbCategory || '').toLowerCase()
  if (eyebrow.includes('technology') || eyebrow.includes('automate') || eyebrow.includes('ai') || eyebrow.includes('messaging')) return true
  if (crumb.includes('build') || crumb.includes('automate')) return true
  return false
}

const DIGITAL_MARKETING_SLUGS = new Set([
  'seo-marketing',
  'content-marketing',
  'technical-seo-audits',
  'local-international-seo',
  'ai-search-optimization',
  'google-ads-paid-marketing',
  'meta-instagram-ads',
  'linkedin-b2b-campaigns',
  'youtube-advertising',
  'remarketing-retargeting',
  'social-media-management',
  'content-calendar-posting',
  'community-management',
  'reels-short-form-video',
  'branding-logo-design',
  'ad-creative-design',
  'social-media-design',
  'marketing-collaterals',
  'packaging-design',
  'digital-marketing',
])

function isDigitalMarketingService(svc) {
  if (!svc) return false
  if (DIGITAL_MARKETING_SLUGS.has(svc.slug)) return true
  const eyebrow = (svc.eyebrow || '').toLowerCase()
  const crumb = (svc.crumbCategory || '').toLowerCase()
  if (eyebrow.includes('digital marketing') || crumb.includes('digital marketing')) return true
  return false
}

function formatDigitalMarketingPrice(rawPrice) {
  if (!rawPrice || rawPrice.toLowerCase().includes('custom')) return 'Custom quote'
  let clean = rawPrice.trim()
  clean = clean.replace(/\/month$/i, '/mo').replace(/\/mo$/i, '/mo')
  if (!clean.toLowerCase().includes('/mo')) {
    clean = `${clean}/mo`
  }
  return clean
}

function getServiceHighlights(svc) {
  if (!svc) return []
  // Try to grab items from sections.included or sections.benefits or sections.pricing
  if (svc.sections?.included?.items && svc.sections.included.items.length > 0) {
    return svc.sections.included.items.slice(0, 4).map(it => it.replace(/<[^>]*>?/gm, '').trim())
  }
  if (svc.sections?.benefits?.items && svc.sections.benefits.items.length > 0) {
    return svc.sections.benefits.items.slice(0, 4).map(it => it.replace(/<[^>]*>?/gm, '').trim())
  }
  return [
    'Dedicated Account Manager',
    'Custom Growth Strategy',
    'Transparent Monthly Reporting',
    '100% Performance-Driven'
  ]
}

/* ── Website Development packages (Static / Dynamic / E-commerce on one page) ── */
const WEBSITE_PACKAGES = [
  { slug: 'static-website',    title: 'Static Website Development',     desc: 'Fast, lightweight brochure sites for businesses whose content rarely changes.', amount: 4999 },
  { slug: 'dynamic-website',   title: 'Dynamic Website Development',    desc: 'CMS-powered sites you can update yourself — blogs, case studies, new offerings.', amount: 24999 },
  { slug: 'ecommerce-website', title: 'E-commerce Website Development', desc: 'Your own online store with catalogue, cart and payment gateway.', amount: 34999 },
]
const PACKAGE_PAGES = { 'website-development': WEBSITE_PACKAGES }

function parsePrice(raw) {
  const n = parseFloat(String(raw || '').replace(/[₹,*]/g, ''))
  return !isNaN(n) && n > 0 ? n : null
}

/* Does this service page show a fixed amount the customer can pay? */
function hasPayableAmount(svc) {
  if (!svc) return false
  if (REGISTRATION_PLANS[svc.slug] || PACKAGE_PAGES[svc.slug]) return true
  return parsePrice(svc.priceCard?.price) !== null
}

function PayMsg({ msg }) {
  if (!msg) return null
  const ok = msg.startsWith('✅'), bad = msg.startsWith('❌')
  return (
    <div role="status" aria-live="polite" style={{ marginTop: 10, padding: '10px 12px', borderRadius: 8, background: ok ? '#DCFCE7' : bad ? '#FEF2F2' : '#FEF9C3', border: `1px solid ${ok ? '#BBF7D0' : bad ? '#FECACA' : '#FDE68A'}`, fontSize: 12.5, color: ok ? '#166534' : bad ? '#DC2626' : '#854D0E', lineHeight: 1.5 }}>{msg}</div>
  )
}

function WebsitePackages({ packages }) {
  const { isLoggedIn, token } = useUserAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [loadingKey, setLoadingKey] = useState(null)
  const [msg, setMsg] = useState({ key: null, text: '' })

  async function pay(pkg) {
    if (!isLoggedIn) { navigate('/user/login', { state: { from: location.pathname, tab: 'login' } }); return }
    setLoadingKey(pkg.slug); setMsg({ key: null, text: '' })
    const report = text => setMsg({ key: pkg.slug, text })
    await openRazorpayCheckout({ amount: pkg.amount, serviceSlug: pkg.slug, serviceTitle: pkg.title, token, onSuccess: report, onError: report })
    setLoadingKey(null)
  }

  return (
    <section id="packages" className="section-sm" style={{ paddingBottom: 0 }}>
      <div className="wrap">
        <SectionHeading>Choose your website</SectionHeading>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {packages.map(pkg => (
            <div key={pkg.slug} style={{ background: 'white', border: '1px solid var(--edge)', backdropFilter: 'blur(16px)', WebkitBackdropFilter: 'blur(16px)', borderRadius: 14, padding: '18px 20px', boxShadow: 'var(--lift)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 18, flexWrap: 'wrap' }}>
                <div style={{ flex: '1 1 300px', minWidth: 0 }}>
                  <h3 style={{ fontSize: 18, fontWeight: 800, color: 'var(--ink)', margin: '0 0 4px' }}>{pkg.title}</h3>
                  <p style={{ fontSize: 14, color: 'var(--copy)', margin: '0 0 6px', lineHeight: 1.6 }}>{pkg.desc}</p>
                  <Link to={`/services/${pkg.slug}`} style={{ fontSize: 13.5, fontWeight: 700, color: 'var(--action)' }}>View details →</Link>
                </div>
                <div style={{ textAlign: 'right', flex: '0 0 auto' }}>
                  <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--copy)', textTransform: 'uppercase', letterSpacing: '.08em' }}>Starts from</div>
                  <div style={{ fontSize: 26, fontWeight: 900, color: 'var(--ink)', lineHeight: 1.2 }}>₹{pkg.amount.toLocaleString('en-IN')}</div>
                  <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--copy)' }}>+ GST</div>
                </div>
                <button type="button" onClick={() => pay(pkg)} disabled={loadingKey !== null} aria-busy={loadingKey === pkg.slug}
                  className="pricing-plan-btn" style={{ flex: '0 0 auto', width: 'auto', minWidth: 170, opacity: loadingKey !== null && loadingKey !== pkg.slug ? .7 : 1, cursor: loadingKey !== null ? 'not-allowed' : 'pointer' }}>
                  {loadingKey === pkg.slug ? 'Processing…' : isLoggedIn ? `Pay ₹${pkg.amount.toLocaleString('en-IN')} →` : 'Login to Pay →'}
                </button>
              </div>
              {msg.key === pkg.slug && <PayMsg msg={msg.text} />}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* Hero "Pay" button for registration services — only shown to logged-in users. */
function HeroPayButton({ svc }) {
  const { isLoggedIn, token } = useUserAuth()
  const [loading, setLoading] = useState(false)
  const [msg, setMsg] = useState('')
  if (!isLoggedIn || !isRegistrationService(svc)) return null

  // Services with Basic/Standard/Premium plans (Pvt Ltd, OPC, LLP) show their
  // prices in the plan cards below, so no "Pay from ₹X" button in the hero.
  if (REGISTRATION_PLANS[svc.slug]) return null
  // Trademark pays through the "Proceed to Pay" popup in the price card instead.
  if (svc.priceCard?.hideBuyNow) return null
  const amount = parsePrice(svc.priceCard?.price)
  if (!amount) return null
  async function pay() {
    setLoading(true); setMsg('')
    await openRazorpayCheckout({ amount, serviceSlug: svc.slug || '', serviceTitle: svc.title, token, onSuccess: setMsg, onError: setMsg })
    setLoading(false)
  }
  return (
    <>
      <button type="button" onClick={pay} disabled={loading} aria-busy={loading} className="pricing-plan-btn" style={{ width: 'auto', padding: '0 24px', cursor: loading ? 'not-allowed' : 'pointer' }}>
        {loading ? 'Processing…' : `Pay ₹${amount.toLocaleString('en-IN')} →`}
      </button>
      {msg && <div style={{ flexBasis: '100%' }}><PayMsg msg={msg} /></div>}
    </>
  )
}

function ServiceAside({ priceCard, helpCard, svc }) {
  const navigate = useNavigate()
  const [showFeeModal, setShowFeeModal] = useState(false)
  // Trademark has its own payment popup (applicant type, classes, details -> Razorpay).
  const hasCheckoutPortal = svc?.slug === 'trademark-registration'
  const otherGovtFee = GOVT_FEE_BREAKDOWN[svc?.slug]?.categories?.find(c => c.key === 'other')?.rows?.[0]?.amount
  const isDM = isDigitalMarketingService(svc)
  const hasTieredPlans = !!(svc?.slug && (REGISTRATION_PLANS[svc.slug] || PACKAGE_PAGES[svc.slug]))
  // Registration & IT services that already show an amount don't need a "Request Quote" form.
  const hideQuoteForm = (isRegistrationService(svc) || isITService(svc)) && hasPayableAmount(svc)
  const hasPrice = priceCard.price && priceCard.price !== 'Custom quote' && !hasTieredPlans
  const waMsg = encodeURIComponent(`Hi, I'm interested in ${svc.title}`)
  // Clean any specified fee/tax disclaimer text requested to be removed
  const rawSub = priceCard?.sub || ''
  const cleanSub = rawSub
    .replace(/\+?\s*Govt\.?\s*fees?\s*\(depends on state\)\s*\+?\s*GST/gi, '')
    .replace(/\+?\s*Govt\.?\s*fee\s*\(depends on state\)\s*\+?\s*GST/gi, '')
    .replace(/\+?\s*government fee & taxes,\s*shown separately/gi, '')
    .replace(/\+?\s*taxes,\s*shown separately/gi, '')
    .trim()

  // Label: "CHOOSE PLAN" for Digital Marketing, else existing priceCard.label
  const boxLabel = isDM ? 'CHOOSE PLAN' : priceCard.label

  const displayedPrice = priceCard.price

  function handleMonthlyPlansClick() {
    const targetService = svc?.slug || ''
    navigate(`/pricing?cat=dm&service=${encodeURIComponent(targetService)}#plans`)
  }

  const dmHighlights = isDM ? getServiceHighlights(svc) : []

  return (
    <aside id="quote-form" className="svc-aside">
      {/* Blue pricing card — skipped for tiered-plan services (Pvt Ltd/LLP/OPC):
          their pricing + "Get Started" CTA already live in the plan cards above,
          so repeating it here would just be duplicate "paying" content taking
          up space in this column. */}
      {!hasTieredPlans && (
        <div style={{ background: 'var(--paper)', border: '1px solid rgba(56, 189, 248, 0.25)', backdropFilter: 'blur(16px)', WebkitBackdropFilter: 'blur(16px)', borderRadius: 16, padding: '24px 20px', color: 'var(--ink)', marginBottom: 16, boxShadow: 'var(--lift)' }}>
          {isDM ? (
            <div style={{ marginBottom: 16 }}>
              <div style={{ fontSize: 13, fontWeight: 800, letterSpacing: '.12em', textTransform: 'uppercase', color: 'var(--action)', marginBottom: 4 }}>CHOOSE PLAN</div>
              <div style={{ fontSize: 'clamp(20px,3.8vw,28px)', fontWeight: 900, color: 'var(--ink)', lineHeight: 1.2 }}>
                Choose your monthly plan below
              </div>
            </div>
          ) : (
            <>
              <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: '.1em', textTransform: 'uppercase', color: 'var(--ink)', marginBottom: 8 }}>{boxLabel}</div>
              {hasPrice ? (
                <>
                  <div style={{ fontSize: 'clamp(24px,4.5vw,38px)', fontWeight: 900, color: 'var(--ink)', lineHeight: 1.15, marginBottom: (cleanSub || priceCard.govtFee) ? 4 : 16, wordBreak: 'break-word', overflowWrap: 'anywhere' }}>
                    {(() => {
                      const m = displayedPrice.match(/^(.*?)(\s*\+\s*.+)?$/)
                      const main = m?.[1] || displayedPrice
                      const suffix = m?.[2]?.trim()
                      return (
                        <>
                          {main}
                          {suffix ? <span style={{ fontSize: '0.42em', fontWeight: 700, color: 'var(--ink)', marginLeft: 6 }}>{suffix}</span> : null}
                        </>
                      )
                    })()}
                  </div>
                  {cleanSub ? (
                    <div style={{ fontSize: 12.5, color: 'var(--ink)', marginBottom: 16 }}>{cleanSub}</div>
                  ) : null}
                  {/* Government fee: a quiet line under the price (trademark), so the card stays clean. */}
                  {priceCard.govtFee ? (
                    hasCheckoutPortal ? (
                      <div style={{ margin: '0 0 18px', paddingBottom: 16, borderBottom: '1px solid var(--edge)' }}>
                        <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--ink)' }}>
                          + Govt fee {priceCard.govtFee.amount} <span style={{ fontWeight: 600, color: 'var(--ink)' }}>per class</span>
                        </div>
                        {otherGovtFee ? (
                          <div style={{ fontSize: 12, color: 'var(--ink)', marginTop: 2 }}>
                            ₹{otherGovtFee.toLocaleString('en-IN')} per class for other applicants
                          </div>
                        ) : null}
                      </div>
                    ) : (
                      <div style={{ margin: '10px 0 16px', padding: '10px 12px', borderRadius: 10, background: 'rgba(255,255,255,.10)', border: '1px solid var(--edge)' }}>
                        <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: 10 }}>
                          <span style={{ fontSize: 13, fontWeight: 700, color: 'var(--ink)' }}>+ Govt fee</span>
                          <span style={{ fontSize: 18, fontWeight: 800, color: 'var(--ink)' }}>{priceCard.govtFee.amount}</span>
                        </div>
                        {priceCard.govtFee.note ? (
                          <div style={{ fontSize: 12, lineHeight: 1.5, color: 'var(--ink)', marginTop: 4 }}>{priceCard.govtFee.note}</div>
                        ) : null}
                      </div>
                    )
                  ) : null}
                </>
              ) : (
                <>
                  <div style={{ fontSize: 28, fontWeight: 900, color: 'var(--ink)', lineHeight: 1, marginBottom: cleanSub ? 4 : 16 }}>Custom Quote</div>
                  {cleanSub ? (
                    <div style={{ fontSize: 12.5, color: 'var(--ink)', marginBottom: 16 }}>{cleanSub}</div>
                  ) : null}
                </>
              )}
            </>
          )}
          <Link to="/company/contact" style={{ display: 'block', textAlign: 'center', padding: '12px', borderRadius: 10, background: 'var(--action)', color: '#fff', fontWeight: 700, fontSize: 14, textDecoration: 'none', marginBottom: 10, boxShadow: '0 4px 14px rgba(30, 111, 251, 0.35)' }}>
            Talk to Our Expert →
          </Link>
          <a href={`https://wa.me/918548854859?text=${waMsg}`} target="_blank" rel="noopener noreferrer" aria-label={`WhatsApp us about ${svc.title}`} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, padding: '11px', borderRadius: 10, background: '#087943', color: '#fff', fontWeight: 700, fontSize: 14, textDecoration: 'none', marginBottom: 4 }}>
            <svg viewBox="0 0 32 32" width={18} height={18} fill="currentColor" aria-hidden="true"><path d={WA_PATH} /></svg>
            WhatsApp Us
          </a>
          {isDM ? (
            <div style={{ marginTop: 10 }}>
              <button
                onClick={handleMonthlyPlansClick}
                style={{
                  display: 'block', width: '100%', textAlign: 'center',
                  padding: '12px', borderRadius: 10,
                  background: 'var(--action)',
                  color: '#fff', fontWeight: 700, fontSize: 14,
                  border: '1px solid var(--edge)',
                  cursor: 'pointer', fontFamily: 'inherit',
                  transition: 'background .15s'
                }}
                onMouseEnter={e => { e.currentTarget.style.background = 'var(--pressed)' }}
                onMouseLeave={e => { e.currentTarget.style.background = 'var(--action)' }}
              >
                Monthly Plans
              </button>

              {/* Service points according to price/plan below monthly plans */}
              {dmHighlights.length > 0 && (
                <div style={{
                  marginTop: 16,
                  paddingTop: 14,
                  borderTop: '1px solid var(--edge)'
                }}>
                  <div style={{
                    fontSize: 11,
                    fontFamily: 'var(--font)',
                    fontWeight: 800,
                    letterSpacing: '.12em',
                    textTransform: 'uppercase',
                    color: 'var(--copy)',
                    marginBottom: 10
                  }}>
                    Key Service Highlights:
                  </div>
                  <ul style={{
                    listStyle: 'none',
                    padding: 0,
                    margin: 0,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 8
                  }}>
                    {dmHighlights.map((pt, idx) => (
                      <li key={idx} style={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: 8,
                        fontSize: 12.5,
                        color: 'var(--ink)',
                        lineHeight: 1.45
                      }}>
                        <svg style={{ width: 14, height: 14, stroke: 'var(--action)', fill: 'none', strokeWidth: 2.5, flex: 'none', marginTop: 2 }} viewBox="0 0 24 24">
                          <path d="M20 6 9 17l-5-5" />
                        </svg>
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ) : hasCheckoutPortal ? (
            <button
              type="button"
              onClick={() => setShowFeeModal(true)}
              aria-haspopup="dialog"
              style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, width: '100%', marginTop: 10, padding: '12px', borderRadius: 10, background: 'var(--action)', color: '#fff', fontWeight: 800, fontSize: 14, border: 0, cursor: 'pointer', fontFamily: 'inherit', boxShadow: '0 4px 16px rgba(30, 111, 251, 0.4)', transition: 'transform .15s' }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-1px)' }}
              onMouseLeave={e => { e.currentTarget.style.transform = 'none' }}
            >
              <svg viewBox="0 0 24 24" width={16} height={16} fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="4" y="11" width="16" height="10" rx="2" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /></svg>
              Proceed to Pay →
            </button>
          ) : priceCard.hideBuyNow ? null : (
            <BuyNowButton svc={svc} priceCard={priceCard} />
          )}
        </div>
      )}
      {showFeeModal && hasCheckoutPortal && (
        <TrademarkCheckoutModal svc={svc} onClose={() => setShowFeeModal(false)} />
      )}
      {!hideQuoteForm && <div style={{ marginBottom: 16 }}><QuoteForm svc={svc} /></div>}
      <div className="help-card">
        <h3>{helpCard.title}</h3>
        <p>{helpCard.body}</p>
        <button className="btn btn-soft" data-open-ai="true" style={{ width: '100%', marginBottom: 8, justifyContent: 'center' }}>Ask Sneha</button>
        <Link to="/company/contact" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>Talk to Our Expert</Link>
      </div>
    </aside>
  )
}



/* ── Dynamic Category Icon Selector for Service Subsections ── */
const specialtyArt = {
  'startup-india-dpiit': 'formation',
  'branding-logo-design': 'design',
  'ad-creative-design': 'design',
  'packaging-design': 'design',
  'marketing-collaterals': 'design',
  'social-media-design': 'design',
  hrms: 'profile',
}

function topicForService({ title, crumbCategory, slug }) {
  if (/seo|search optimization|llm visibility/i.test(title)) return 'search'
  if (/mobile app/i.test(title)) return 'mobile'
  if (/automation|ai powered|ai-powered|ai voice|chatbot/i.test(title)) return 'automation'
  if (/accounting|payroll/i.test(title)) return 'finance'
  if (specialtyArt[slug]) return specialtyArt[slug]
  if (/gst|tax|filing|compliance|accounting|payroll|licen[cs]e|iso|msme/i.test(title)) return 'filing'
  if (/agreement|legal|trademark|documentation|copyright|patent/i.test(title)) return 'agreement'
  if (/registration|incorporation|business setup|company|partnership/i.test(title)) return 'formation'
  if (/whatsapp|chatbot|voice|sms|email/i.test(title)) return 'contact'
  if (/website|software|development|crm|technical|automation/i.test(title)) return 'tech'
  if (/marketing|advertis|seo|ads|social|growth|fundraising/i.test(title) || crumbCategory === 'GROW') return 'growth'
  return 'network'
}

// Promotional starting prices specifically for the floating advertisement card
const FLOATING_AD_STARTING_PRICES = {
  'seo-marketing': 'Starting from ₹4,999',
  'content-marketing': 'Starting from ₹4,999',
  'ai-search-optimization': 'Starting from ₹4,999',
  'google-ads-paid-marketing': 'Starting from ₹4,999',
  'meta-instagram-ads': 'Starting from ₹4,999',
  'youtube-advertising': 'Starting from ₹4,999',
  'branding-logo-design': 'Starting from ₹4,999',
  'ad-creative-design': 'Starting from ₹4,999',
  'marketing-collaterals': 'Starting from ₹4,999',
  'social-media-design': 'Starting from ₹4,999',
  'packaging-design': 'Starting from ₹4,999',
  'remarketing-retargeting': 'Starting from ₹4,999',
  'llm-visibility-citations': 'Starting from ₹4,999',
  'technical-seo-audits': 'Starting from ₹4,999',
  'local-international-seo': 'Starting from ₹4,999',
  'linkedin-b2b-campaigns': 'Starting from ₹4,999',
}

export default function ServicePage({ svc }) {
  const { title, eyebrow, crumbCategory, lead, toc, sections, related, priceCard, helpCard, slug } = svc
  /* Filter pricing section from TOC and section order */
  const filteredToc = toc.filter(t => t.href !== '#pricing')
  const sectionOrder = filteredToc.map(t => t.href.replace('#', ''))

  // Sticky CTA price: on pages with Basic/Standard/Premium tiers (Pvt Ltd,
  // LLP, OPC registration) the entry price is the Basic tier, not the
  // priceCard's default (Standard) figure — so the sticky bar always shows
  // what the visitor actually pays to get started.
  // Promotional starting prices take priority on promotional floating ad cards.
  const promoPrice = FLOATING_AD_STARTING_PRICES[slug]
  const tieredPlans = REGISTRATION_PLANS[slug]?.plans
  const basicPlan = tieredPlans?.find(p => p.tier === 'Basic')
  const stickyPriceLabel = promoPrice || (basicPlan
    ? `From ${basicPlan.price}${basicPlan.priceNote ? ` ${basicPlan.priceNote}` : ''}`
    : (priceCard?.price && priceCard.price !== 'Custom quote' ? (priceCard.govtFee ? `From ${priceCard.price} + Govt fee` : `Starting from ${priceCard.price}`) : undefined))
  const schemas = [
    serviceSchema(svc, slug),
    breadcrumbSchema([{ name: 'Home', url: '/' }, { name: 'Services', url: '/services' }, { name: crumbCategory, url: '/services' }, { name: title, url: `/services/${slug}` }]),
    sections.faq ? faqSchema(sections.faq.items) : null,
  ].filter(Boolean)

  return (
    <>
      <SEO title={svc.metaTitle?.replace(' | LauncherDesk', '') || title} description={svc.metaDesc} canonical={`/services/${slug}`} jsonLd={schemas} />

      {/* ── Hero ── */}
      <header className="page-hero service-intro" style={{
        background: 'var(--paper)',
        borderBottom: '1px solid var(--edge)',
        paddingTop: 'clamp(36px,4.5vw,56px)',
        paddingBottom: 'clamp(36px,4.5vw,56px)',
        position: 'relative', overflow: 'hidden',
      }}>
        <div aria-hidden="true" style={{
          position: 'absolute', inset: 0, pointerEvents: 'none',
          background: 'radial-gradient(800px 500px at 70% 20%, rgba(33, 150, 243, 0.06), transparent 70%)'
        }} />
        <div className="wrap" style={{ position: 'relative', zIndex: 1 }}>
          <div className="svc-hero-grid">
            <div className="svc-hero-content">
              <nav className="crumb reveal-up in" aria-label="Breadcrumb" style={{ marginBottom: 14 }}>
                <Link to="/">Home</Link><ChevSvg />
                <Link to="/services">Services</Link><ChevSvg />
                <span>{crumbCategory}</span><ChevSvg />
                <span className="cur" aria-current="page">{title}</span>
              </nav>
              {/* Eyebrow — CSS ::before on .page-hero .eyebrow adds the dot automatically */}
              <span className="eyebrow reveal-up in" style={{ marginBottom: 16 }}>{eyebrow}</span>
              <h1 className="reveal-up in" style={{ fontSize: 'clamp(29px, 3.45vw, 50px)', fontWeight: 750, letterSpacing: '-.04em', lineHeight: 1.08, color: 'var(--ink)', margin: '0 0 16px', maxWidth: 640, overflowWrap: 'break-word', wordBreak: 'normal' }}>
                {title}
                {svc.titleSuffix && <> <span style={{ color: 'var(--blue)', whiteSpace: 'normal' }}>{svc.titleSuffix}</span></>}
              </h1>
              <p className="reveal-up in" style={{ fontSize: 'clamp(14px,1.5vw,16px)', color: 'var(--text-2)', lineHeight: 1.7, maxWidth: 560, marginBottom: 24 }}>
                {lead}
              </p>
              <div className="hero-cta reveal-up in" style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginBottom: 0 }}>
                <Link to="/company/contact" className="btn btn-primary">
                  Talk to Our Expert{' '}
                  <svg className="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={ARROW} /></svg>
                </Link>
                <a href={`https://wa.me/918548854859?text=${encodeURIComponent(`Hi, I'm interested in ${title}`)}`} target="_blank" rel="noopener noreferrer" className="btn btn-wa" style={{ fontWeight: 700, boxShadow: '0 4px 14px rgba(37,211,102,.3)' }}>
                  <svg viewBox="0 0 32 32" width={18} height={18} fill="currentColor" aria-hidden="true"><path d={WA_PATH} /></svg>
                  WhatsApp Us
                </a>
                <HeroPayButton svc={svc} />
              </div>
            </div>
            <div className="svc-hero-visual-col">
              <TopicArt kind={topicForService(svc)} />
            </div>
          </div>
        </div>
      </header>
      {related?.length > 0 && <RelatedServices items={related} />}

      {PACKAGE_PAGES[svc?.slug] && <WebsitePackages packages={PACKAGE_PAGES[svc.slug]} />}

      {/* ── Pricing plans (Basic/Standard/Premium) — shown first, full width, before Overview ── */}
      {REGISTRATION_PLANS[svc?.slug] && (
        <section id="pricing-cta" className="section-sm" style={{ overflow: 'visible', paddingBottom: 0 }}>
          <div className="wrap" style={{ overflow: 'visible' }}>
            <RegistrationPricingPlans svc={svc} />
            <ContextualCta
              prompt="Want to know your exact cost?"
              label="Get Exact Quote"
              href="#quote-form"
              intent="high"
              event={CTA_EVENTS.getExactQuote}
              secondaryLabel="WhatsApp Us"
              secondaryHref={`https://wa.me/918548854859?text=${encodeURIComponent(`Hi, I'd like an exact quote for ${title}`)}`}
            />
          </div>
        </section>
      )}

      {/* ── Body — 3-column layout ── */}
      <section className="section-sm" style={{ overflow: 'visible' }}>
        <div className="wrap" style={{ overflow: 'visible' }}>
          <div className="svc-layout" style={{ overflow: 'visible' }}>
            <div className="svc-toc-col"><Toc items={filteredToc} /></div>
            <main className="svc-body">
              {sectionOrder.map(id => {
                const rendered = id === 'faq'
                  ? <FaqSection key="faq" data={sections.faq} />
                  : <SectionContent key={id} id={id} data={sections[id]} />
                // Phase 16 — a contextual CTA right where hesitation is highest:
                // immediately after the documents checklist ("have your
                // documents ready?") and immediately after the FAQ.
                if (id === 'documents' && sections.documents) {
                  return (
                    <div key={`${id}-wrap`}>
                      {rendered}
                      <ContextualCta
                        prompt="Keep your documents ready"
                        label="Start Registration"
                        href="#quote-form"
                        intent="high"
                        event={CTA_EVENTS.startRegistration}
                      />
                    </div>
                  )
                }
                if (id === 'faq') {
                  return (
                    <div key="faq-wrap">
                      {rendered}
                      <ContextualCta
                        prompt="Have more to ask?"
                        label="Ask Sneha"
                        askSneha
                        intent="low"
                        event={CTA_EVENTS.faqAskSneha}
                        secondaryLabel="Talk to Our Expert"
                        secondaryTo="/company/contact"
                      />
                    </div>
                  )
                }
                return rendered
              })}
              {isRegistrationService(svc) && svc?.slug !== 'iso-certification' && (
                <div style={{ marginTop: 28, padding: '12px 16px', borderRadius: 10, background: 'white', border: '1px solid var(--edge)', fontSize: 12.5, color: 'var(--copy)', lineHeight: 1.6 }}>
                  <strong style={{ color: 'var(--ink)' }}>Please note:</strong> LauncherDesk assists with preparation and submission. Final approval depends on the government authority and may vary by document completeness and workload.
                </div>
              )}
              <WhyChooseGrid />
            </main>
            <div className="svc-aside-col"><ServiceAside priceCard={priceCard} helpCard={helpCard} svc={svc} /></div>
          </div>
        </div>
      </section>



      <StickyServiceCta
        title={title}
        priceLabel={stickyPriceLabel}
        waMessage={`Hi, I'm interested in ${title}`}
      />
    </>
  )
}