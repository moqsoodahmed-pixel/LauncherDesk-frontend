import TopicArt from '../../components/TopicArt'
import { useState, useEffect, useCallback, useRef } from 'react'
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom'
import SEO from '../../components/SEO'
import {
  agreementBySlug, AGREEMENT_PRICING, AGREEMENT_DOCUMENTS, LD_WA,
  agreementOverview, agreementPurpose, agreementWhenToUse, AGREEMENT_BENEFITS, AGREEMENT_FEATURES,
  agreementEligibility, AGREEMENT_PROCESS, agreementFaqs, relatedAgreements, getDraftPreview,
} from '../../data/agreements'
import { EAccordion } from '../estamp/estampKit'
import { CERT_CSS, rupeesInWords } from '../estamp/StampCertificate'

const inr = n => `₹${Number(n).toLocaleString('en-IN')}`

const CSS = `
.agd-wrap { max-width:1480px; margin:0 auto; padding:0 36px; box-sizing:border-box; }
@media (min-width:1025px) { .agd-wrap { max-width:1460px; width:calc(100% - 40px); } }
@media (max-width:1280px) { .agd-wrap { padding:0 20px; } }
@media (max-width:768px) { .agd-wrap { padding:0 14px; } }

.agd-crumb { font-size:13.5px; color:var(--text-3); margin:20px 0 0; }
.agd-crumb a { color:var(--text-3); text-decoration:none; } .agd-crumb a:hover { color:var(--blue); }

.agd-hero { background:var(--bg-primary, #0A0E14); padding:clamp(28px,4vw,48px) 0 clamp(36px,5vw,56px); border-bottom:1px solid var(--line); }
.agd-eyebrow { display:inline-block; margin:0 0 14px; padding:5px 14px; border-radius:99px; background:rgba(33, 150, 243, 0.12); color:var(--blue, #2196F3);
  font-size:12px; font-weight:800; letter-spacing:.07em; text-transform:uppercase; border:1px solid rgba(33, 150, 243, 0.25); }
.agd-hero h1 { font-size:clamp(28px,3.6vw,40px); line-height:1.2; letter-spacing:-.03em; font-weight:800; margin:0 0 12px; color:var(--ink); }
.agd-hero p { font-size:16px; line-height:1.6; color:var(--text-2, #B9C2CF); max-width:62ch; margin:0 0 20px; }
.agd-badges { display:flex; flex-wrap:wrap; gap:10px; }
.agd-badge { padding:6px 14px; border-radius:99px; background:rgba(255, 255, 255, 0.05); color:var(--ink); font-size:13px; font-weight:700; border:1px solid var(--line); }

.agd-body { padding:clamp(32px,4vw,48px) 0 clamp(48px,6vw,72px); }
.agd-body.has-draft .agd-wrap { display:grid; grid-template-columns:minmax(0,1fr) minmax(0,500px); gap:clamp(24px,3vw,40px); align-items:start; }

.agd-sec { margin-bottom:clamp(32px,4vw,44px); }
.agd-sec:last-child { margin-bottom:0; }
.agd-sec h2 { font-size:clamp(20px,2.4vw,26px); color:var(--ink); margin:0 0 20px; font-weight:800; letter-spacing:-.02em; }

.agd-tiers { display:grid; grid-template-columns:1fr 1fr; gap:18px; }
.agd-tier { border:1.5px solid var(--line); border-radius:16px; padding:22px; background:var(--card); backdrop-filter:blur(16px); text-align:left; cursor:pointer;
  font-family:inherit; width:100%; display:block; transition:border-color .15s, background .15s; color:var(--ink); }
.agd-tier:hover { border-color:var(--blue, #2196F3); }
.agd-tier[aria-pressed="true"] { border-color:var(--blue, #2196F3); background:rgba(33, 150, 243, 0.12); box-shadow:0 0 0 3px rgba(33, 150, 243, 0.18); }
.agd-tier h3 { margin:0 0 6px; font-size:17px; color:var(--ink); display:flex; align-items:center; gap:8px; }
.agd-tier .sel-dot { width:18px; height:18px; border-radius:50%; border:2px solid var(--line); flex:none; display:grid; place-items:center; }
.agd-tier[aria-pressed="true"] .sel-dot { border-color:var(--blue, #2196F3); background:var(--blue, #2196F3); }
.agd-tier[aria-pressed="true"] .sel-dot::after { content:''; width:7px; height:7px; border-radius:50%; background:#fff; }
.agd-tier .docval { font-size:13px; color:var(--text-3); margin:0 0 14px; }
.agd-tier .price { font-size:30px; font-weight:800; color:var(--ink); letter-spacing:-.02em; }
.agd-tier .price span { font-size:14px; font-weight:600; color:var(--text-3); }
.agd-tier ul { list-style:none; margin:16px 0 0; padding:0; display:grid; gap:9px; }
.agd-tier li { font-size:14px; color:var(--text-2, #B9C2CF); display:flex; gap:8px; }
.agd-tier li::before { content:'✓'; color:var(--blue, #2196F3); font-weight:800; flex:none; }

.agd-docs { list-style:none; margin:0; padding:0; display:grid; gap:10px; max-width:60ch; }
.agd-docs li { font-size:14.5px; color:var(--text-2, #B9C2CF); padding:12px 16px; background:var(--card); border:1px solid var(--line); border-radius:10px; }

.agd-cta { display:flex; justify-content:space-between; align-items:center; gap:20px; flex-wrap:wrap; border-radius:22px;
  padding:clamp(24px,3vw,32px); background:var(--card-glass, rgba(22, 27, 34, 0.78)); backdrop-filter:blur(24px); border:1px solid var(--line); }
.agd-cta h3 { margin:0 0 4px; font-size:clamp(18px,2.2vw,22px); color:var(--ink); letter-spacing:-.02em; }
.agd-cta p { margin:0; font-size:13.5px; color:var(--text-2, #B9C2CF); }
.agd-cta a { background:var(--grad); color:#fff; font-weight:800; padding:14px 24px; border-radius:11px; text-decoration:none; white-space:nowrap; box-shadow:0 4px 16px rgba(30,136,229,0.35); }
.agd-cta a:hover { transform:translateY(-1px); }

/* White Paper e-Stamp + Agreement Draft — sticky, internally scrollable, anti-screenshot & anti-copy protected */
.agd-draft-col { position:sticky; top:96px; min-width:0; }

.agd-paper-shell {
  position:relative; border-radius:14px; overflow:hidden;
  background:#FFFFFF;
  border:1px solid var(--edge);
  box-shadow:var(--lift);
  user-select:none; -webkit-user-select:none; -moz-user-select:none; -ms-user-select:none;
  -webkit-touch-callout:none; -webkit-user-drag:none;
}
.agd-doc {
  position:relative; background:#FFFFFF; padding:14px 14px 24px;
  font-family:Georgia, 'Times New Roman', serif;
  max-height:74vh; overflow-y:auto; overscroll-behavior:contain;
  color:#1E293B;
  user-select:none; -webkit-user-select:none; -moz-user-select:none; -ms-user-select:none;
  -webkit-touch-callout:none;
}
.agd-doc.is-shielded,
.agd-draft-col.is-shielded .agd-doc { visibility:hidden !important; opacity:0 !important; transition:none !important; }

.agd-paper-sheet {
  position:relative; margin-top:14px; padding:22px 20px;
  background:#FFFFFF; border:1px solid #E2E8F0; border-radius:4px;
  box-shadow:0 1px 4px rgba(15,23,42,0.06);
}
.agd-doc h4 { text-align:center; font-size:15.5px; letter-spacing:.03em; margin:0 0 14px; color:#0F172A; font-weight:800; text-decoration:underline; text-underline-offset:4px; }
.agd-doc p { font-size:13px; line-height:1.68; color:#1E293B; margin:0 0 10px; }
.agd-doc mark { background:rgba(29, 93, 184, 0.12); color:#1D4ED8; border-bottom:1px dashed #60A5FA; padding:0 4px; border-radius:2px; font-weight:600; }
.agd-doc .clause { margin:0 0 12px; }
.agd-doc .clause b { display:block; font-size:13px; color:#0F172A; margin-bottom:3px; }
.agd-doc .clause span { font-size:12.5px; line-height:1.62; color:#334155; }
.agd-doc hr { border:0; border-top:1px dashed #CBD5E1; margin:14px 0; }

/* Privacy shield overlay shown immediately on PrintScreen / shortcut keys / focus loss */
.agd-privacy-shield {
  position:absolute; inset:0; z-index:20;
  background:var(--paper);
  display:none; flex-direction:column; align-items:center; justify-content:center;
  text-align:center; padding:24px; color:var(--ink);
}
.agd-draft-col.is-shielded .agd-privacy-shield { display:flex; }
.agd-privacy-shield svg { width:34px; height:34px; stroke:var(--action); margin-bottom:10px; }
.agd-privacy-shield strong { font-family:'Manrope', system-ui, sans-serif; font-size:14.5px; font-weight:800; margin-bottom:6px; color:var(--ink); }
.agd-privacy-shield span { font-family:'Manrope', system-ui, sans-serif; font-size:12.5px; color:var(--copy); max-width:30ch; line-height:1.5; }

.agd-print-blocked { display:none; padding:24px; text-align:center; color:#0F172A; font-weight:700; }

@media print {
  .agd-draft-col, .agd-paper-shell, .agd-doc { display:none !important; visibility:hidden !important; }
  .agd-print-blocked { display:block !important; }
}

@media (max-width:1024px) { .agd-body.has-draft .agd-wrap { grid-template-columns:minmax(0,1fr); } .agd-draft-col { position:static; } .agd-doc { max-height:560px; } }
@media (max-width:700px) { .agd-tiers { grid-template-columns:1fr; } .agd-paper-sheet { padding:16px 14px; } }

.agd-sec p.lead { font-size:15px; line-height:1.65; color:var(--text-2); max-width:70ch; margin:0; }
.agd-benefits { list-style:none; margin:0; padding:0; display:grid; gap:10px; max-width:60ch; }
.agd-benefits li { display:flex; gap:10px; font-size:14.5px; color:var(--text-2); line-height:1.5; }
.agd-benefits li::before { content:'✓'; color:var(--blue); font-weight:800; flex:none; }
.agd-process { list-style:none; margin:0; padding:0; display:grid; grid-template-columns:repeat(4,1fr); gap:16px; counter-reset:agdstep; }
.agd-process li { position:relative; padding:0; }
.agd-process li::before { counter-increment:agdstep; content:counter(agdstep); display:grid; place-items:center; width:36px; height:36px; margin:0 0 10px;
  border-radius:50%; background:rgba(8, 17, 29, 0.9); border:2px solid var(--blue); color:var(--blue); font-weight:800; font-size:14px; }
.agd-process b { display:block; font-size:14.5px; color:var(--ink); margin-bottom:4px; }
.agd-process span { display:block; font-size:13px; color:var(--text-2); line-height:1.5; }
.agd-related { list-style:none; margin:0; padding:0; display:flex; flex-wrap:wrap; gap:10px; }
.agd-related a { display:inline-flex; align-items:center; padding:10px 16px; border-radius:10px; border:1px solid var(--line);
  color:var(--ink); font-weight:700; font-size:14px; text-decoration:none; background:var(--card); }
.agd-related a:hover { border-color:var(--blue); background:rgba(47, 128, 255, 0.12); color:var(--blue); }

@media (max-width:700px) { .agd-process { grid-template-columns:1fr 1fr; } }

.agd-steps { list-style:none; margin:0; padding:0; display:grid; gap:16px; max-width:70ch; }
.agd-steps li { display:flex; gap:14px; align-items:flex-start; }
.agd-steps .n { flex:none; width:32px; height:32px; border-radius:50%; background:rgba(47, 128, 255, 0.12); border:1.5px solid rgba(47, 128, 255, 0.25);
  color:var(--blue); font-weight:800; font-size:14px; display:grid; place-items:center; }
.agd-steps b { display:block; font-size:14.5px; color:var(--ink); margin-bottom:3px; }
.agd-steps span { display:block; font-size:13.5px; color:var(--text-2); line-height:1.5; }

.agd-support { display:flex; gap:12px; flex-wrap:wrap; }
.agd-support a { display:inline-flex; align-items:center; padding:10px 18px; border-radius:10px; border:1.5px solid var(--line);
  color:var(--ink); font-weight:700; font-size:14px; text-decoration:none; background:rgba(255, 255, 255, 0.05); }
.agd-support a:hover { border-color:var(--blue); background:rgba(47, 128, 255, 0.12); color:var(--blue); }
`

/** Replaces each blank-underscore run with a highlighted placeholder span, like a live draft preview. */
function DraftText({ text }) {
  const parts = text.split('_______________')
  return <>{parts.map((p, i) => <span key={i}>{p}{i < parts.length - 1 && <mark>&nbsp;&nbsp;&nbsp;&nbsp;</mark>}</span>)}</>
}

export default function AgreementDetailPage() {
  const { slug } = useParams()
  const navigate = useNavigate()
  const agreement = agreementBySlug(slug)
  const [tier, setTier] = useState('standard')
  const [shielded, setShielded] = useState(false)
  const [shieldReason, setShieldReason] = useState('Window inactive.')
  const draftColRef = useRef(null)
  const shieldUntilRef = useRef(0)
  const releaseTimerRef = useRef(null)

  const triggerShield = useCallback((reason, holdMs = 0) => {
    draftColRef.current?.classList.add('is-shielded')
    if (holdMs > 0) {
      shieldUntilRef.current = Math.max(shieldUntilRef.current, Date.now() + holdMs)
      clearTimeout(releaseTimerRef.current)
      releaseTimerRef.current = setTimeout(() => {
        if (document.hasFocus() && document.visibilityState === 'visible') {
          shieldUntilRef.current = 0
          draftColRef.current?.classList.remove('is-shielded')
          setShielded(false)
        }
      }, holdMs + 50)
    }
    setShieldReason(reason)
    setShielded(true)
  }, [])

  const releaseShield = useCallback((force = false) => {
    if (!force && Date.now() < shieldUntilRef.current) return
    if (!force && !document.hasFocus()) return
    shieldUntilRef.current = 0
    clearTimeout(releaseTimerRef.current)
    draftColRef.current?.classList.remove('is-shielded')
    setShielded(false)
  }, [])

  useEffect(() => {
    const onBlur = () => triggerShield('Document hidden while window is inactive.')
    const onFocus = () => releaseShield(false)
    const onVisibility = () => {
      if (document.visibilityState === 'hidden') {
        triggerShield('Document hidden while tab is inactive.')
      } else {
        releaseShield(false)
      }
    }
    const onMouseLeave = (e) => {
      if (!e.relatedTarget && !e.toElement) {
        triggerShield('Document hidden while cursor is outside the page.')
      }
    }
    const onMouseEnter = () => releaseShield(false)
    const onKeyDown = (e) => {
      const k = (e.key || '').toLowerCase()
      const mod = e.ctrlKey || e.metaKey
      const isPrintScreen = e.key === 'PrintScreen' || e.code === 'PrintScreen' || e.keyCode === 44
      const isMetaOrOs = e.key === 'Meta' || e.key === 'OS' || e.metaKey
      const isCtrlShift = e.ctrlKey && e.shiftKey
      const isSnipCombo = (e.metaKey && e.shiftKey && ['s', '3', '4', '5'].includes(k)) || (e.ctrlKey && e.shiftKey && ['s', 'i', 'j', 'c'].includes(k))
      const isSaveOrPrint = mod && ['p', 's', 'u'].includes(k)
      const isDevTools = e.key === 'F12'
      if (isPrintScreen || isMetaOrOs || isCtrlShift || isSnipCombo || isSaveOrPrint || isDevTools) {
        if (!isMetaOrOs || isSnipCombo || isPrintScreen) {
          e.preventDefault()
          e.stopPropagation()
        }
        triggerShield('Screen capture, printing, and saving are disabled.', isPrintScreen || isMetaOrOs || isSnipCombo ? 2500 : 1200)
      }
    }
    const onKeyUp = (e) => {
      const isPrintScreen = e.key === 'PrintScreen' || e.code === 'PrintScreen' || e.keyCode === 44
      if (isPrintScreen) {
        triggerShield('Screen capture is disabled.', 2500)
      }
    }
    const onBeforePrint = () => triggerShield('Printing is disabled.', 2500)
    const onSelectStart = (e) => {
      if (draftColRef.current?.contains(e.target)) e.preventDefault()
    }

    window.addEventListener('blur', onBlur)
    window.addEventListener('focus', onFocus)
    window.addEventListener('beforeprint', onBeforePrint)
    document.documentElement.addEventListener('mouseleave', onMouseLeave)
    document.documentElement.addEventListener('mouseenter', onMouseEnter)
    document.addEventListener('visibilitychange', onVisibility)
    document.addEventListener('selectstart', onSelectStart)
    document.addEventListener('keydown', onKeyDown, true)
    document.addEventListener('keyup', onKeyUp, true)
    return () => {
      clearTimeout(releaseTimerRef.current)
      window.removeEventListener('blur', onBlur)
      window.removeEventListener('focus', onFocus)
      window.removeEventListener('beforeprint', onBeforePrint)
      document.documentElement.removeEventListener('mouseleave', onMouseLeave)
      document.documentElement.removeEventListener('mouseenter', onMouseEnter)
      document.removeEventListener('visibilitychange', onVisibility)
      document.removeEventListener('selectstart', onSelectStart)
      document.removeEventListener('keydown', onKeyDown, true)
      document.removeEventListener('keyup', onKeyUp, true)
    }
  }, [triggerShield, releaseShield])

  if (!agreement) return <Navigate to="/agreements" replace />

  const { title, sectionTitle, sectionId } = agreement
  const draft = getDraftPreview(agreement)
  const relatedList = relatedAgreements(slug)
  const selected = AGREEMENT_PRICING[tier]
  const stampDutyValue = selected.docValue
  const waLink = `https://wa.me/${LD_WA}?text=${encodeURIComponent(`Hi, I need a ${title} drafted (${selected.label} package, ${inr(selected.price)} + GST).`)}`

  return (
    <>
      <SEO title={`${title} — LauncherDesk`} description={`Get your ${title.toLowerCase()} drafted by our documentation team. Transparent pricing, clear document checklist.`} canonical={`/agreements/${slug}`} />
      <style>{CERT_CSS + CSS}</style>

      <nav className="agd-crumb agd-wrap" aria-label="Breadcrumb">
        <Link to="/">Home</Link> / <Link to="/agreements">Deeds &amp; Agreements</Link> / <Link to={`/agreements#${sectionId}`}>{sectionTitle}</Link> / {title}
      </nav>

      <section className="agd-hero">
        <div className="agd-wrap">
          <div className="topic-frame">
            <div className="topic-copy">
              <span className="agd-eyebrow">{sectionTitle}</span>
              <h1>{title}</h1>
              <p>Our documentation team drafts your {title.toLowerCase()}, reviewed for accuracy before it reaches you.</p>
              <div className="agd-badges">
                <span className="agd-badge">Doorstep delivery</span>
                <span className="agd-badge">Secure legal draft</span>
                <span className="agd-badge">Fast turnaround</span>
              </div>
            </div>
            <TopicArt kind="agreement" />
          </div>
        </div>
      </section>

      <section className={`agd-body${draft ? ' has-draft' : ''}`}>
        <div className="agd-wrap">
          <div>
            <div className="agd-sec">
              <h2>About this Agreement</h2>
              <p className="lead">{agreementOverview(title)}</p>
            </div>

            <div className="agd-sec">
              <h2>Purpose</h2>
              <p className="lead">{agreementPurpose(title)}</p>
            </div>

            <div className="agd-sec">
              <h2>When to Use</h2>
              <p className="lead">{agreementWhenToUse(title)}</p>
            </div>

            <div className="agd-sec">
              <h2>Benefits</h2>
              <ul className="agd-benefits">
                {AGREEMENT_BENEFITS.map(b => <li key={b}>{b}</li>)}
              </ul>
            </div>

            <div className="agd-sec">
              <h2>Key Features</h2>
              <ul className="agd-benefits">
                {AGREEMENT_FEATURES.map(f => <li key={f}>{f}</li>)}
              </ul>
            </div>

            <div className="agd-sec">
              <h2>Eligibility</h2>
              <ul className="agd-benefits">
                {agreementEligibility(title).map(e => <li key={e}>{e}</li>)}
              </ul>
            </div>

            <div className="agd-sec">
              <h2>Required Documents</h2>
              <ul className="agd-docs">
                {AGREEMENT_DOCUMENTS.map(doc => <li key={doc}>{doc}</li>)}
              </ul>
            </div>

            <div className="agd-sec">
              <h2>Process Timeline</h2>
              <ul className="agd-process">
                {AGREEMENT_PROCESS.map(([h, s]) => (
                  <li key={h}><b>{h}</b><span>{s}</span></li>
                ))}
              </ul>
            </div>

            <div className="agd-sec">
              <h2>Step-by-Step Process</h2>
              <ol className="agd-steps">
                {AGREEMENT_PROCESS.map(([h, s], i) => (
                  <li key={h}><span className="n">{i + 1}</span><div><b>{h}</b><span>{s}</span></div></li>
                ))}
              </ol>
            </div>

            <div className="agd-sec">
              <h2>Pricing</h2>
              <div className="agd-tiers" role="radiogroup" aria-label="Choose a package">
                {Object.entries(AGREEMENT_PRICING).map(([key, t]) => (
                  <button type="button" key={key} className="agd-tier" aria-pressed={tier === key} onClick={() => setTier(key)}>
                    <h3><span className="sel-dot" aria-hidden="true" />{t.label}</h3>
                    <p className="docval">{inr(t.docValue)} e-Stamp value</p>
                    <div className="price">{inr(t.price)} <span>+ GST</span></div>
                    <ul>
                      {key === 'standard' ? (
                        <>
                          <li>Legal drafting by our documentation team</li>
                          <li>Government e-Stamp paper included</li>
                          <li>Doorstep delivery of the stamped document</li>
                        </>
                      ) : (
                        <>
                          <li>Everything in Standard</li>
                          <li>Higher-denomination e-Stamp on record</li>
                          <li>Same fast turnaround</li>
                        </>
                      )}
                    </ul>
                  </button>
                ))}
              </div>
            </div>

            <div className="agd-sec">
              <h2>Frequently asked questions</h2>
              <EAccordion items={agreementFaqs(title)} />
            </div>

            {relatedList.length > 0 && (
              <div className="agd-sec">
                <h2>Related agreements</h2>
                <ul className="agd-related">
                  {relatedList.map(r => <li key={r.slug}><Link to={`/agreements/${r.slug}`}>{r.title}</Link></li>)}
                </ul>
              </div>
            )}

            <div className="agd-sec">
              <h2>Support &amp; Contact</h2>
              <p className="lead">Questions before you proceed? Our documentation team is available on WhatsApp and will reply within business hours.</p>
              <div className="agd-support">
                <a className="btn-wa" href={waLink} target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a>
                <a href="tel:+918548854859">Call +91 85488 54859</a>
              </div>
            </div>

            <div className="agd-sec">
              <div className="agd-cta">
                <div>
                  <h3>Ready to get your {title.toLowerCase()} drafted?</h3>
                  <p>{selected.label} package selected — {inr(selected.price)} + GST</p>
                </div>
                <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                  <a className="btn-wa" href={waLink} target="_blank" rel="noopener noreferrer">Ask a question</a>
                  <a href={`/agreements/${slug}/checkout?tier=${tier}`} onClick={e => { e.preventDefault(); navigate(`/agreements/${slug}/checkout?tier=${tier}`) }}>Proceed to Purchase</a>
                </div>
              </div>
            </div>
          </div>

          {draft && (
            <div
              ref={draftColRef}
              className={`agd-draft-col${shielded ? ' is-shielded' : ''}`}
              onContextMenu={e => e.preventDefault()}
              onCopy={e => e.preventDefault()}
              onCut={e => e.preventDefault()}
              onDragStart={e => e.preventDefault()}
            >
              <div className="agd-paper-shell">
                <div className={`agd-doc${shielded ? ' is-shielded' : ''}`}>
                  {/* White / Cream Government e-Stamp Certificate Header */}
                  <figure className="ldc" style={{ margin: 0, boxShadow: '0 4px 18px rgba(15, 23, 42, 0.08)', border: '1px solid #CBD5E1' }} aria-label={`e-Stamp layout for ${title}`}>
                    <div className="ldc-frame">
                      <div className="ldc-top">
                        <span className="ldc-emblem" aria-hidden="true">
                          <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.6"><circle cx="12" cy="12" r="9" /><path d="M12 3v18M3 12h18M5.6 5.6l12.8 12.8M18.4 5.6 5.6 18.4" /></svg>
                        </span>
                        <div className="ldc-title">
                          <strong>INDIA NON JUDICIAL</strong>
                          <span>Government of India / State e-Stamp</span>
                          <em>e-Stamp</em>
                        </div>
                        <span className="ldc-duty"><small>Stamp duty</small><b>₹{stampDutyValue.toLocaleString('en-IN')}</b></span>
                      </div>
                      <dl className="ldc-rows">
                        <dt>Certificate no.</dt>
                        <dd className="empty">Issued after payment</dd>
                        <dt>Description</dt>
                        <dd>{draft.stampDocType || title}</dd>
                        <dt>Purpose</dt>
                        <dd>{draft.stampPurpose || `Execution of ${title}`}</dd>
                        <dt>First party</dt>
                        <dd className="empty">{draft.firstPartyLabel || 'First Party'}</dd>
                        <dt>Second party</dt>
                        <dd className="empty">{draft.secondPartyLabel || 'Second Party'}</dd>
                        <dt>Duty paid by</dt>
                        <dd className="empty">Mutual / As Agreed</dd>
                        <dt>Amount (₹)</dt>
                        <dd>{stampDutyValue.toLocaleString('en-IN')} ({rupeesInWords(stampDutyValue)} only)</dd>
                      </dl>
                      <div className="ldc-foot">
                        <span className="ldc-qr" aria-hidden="true" />
                        <p>Every certificate carries a unique number and can be verified online after it is issued.</p>
                      </div>
                    </div>
                  </figure>

                  {/* White Paper Legal Draft Body */}
                  <div className="agd-paper-sheet">
                    <h4>{draft.docTitle}</h4>
                    {draft.intro.map((p, i) => <p key={i}><DraftText text={p} /></p>)}
                    <hr />
                    {draft.parties.map((p, i) => <p key={i}><DraftText text={p} /></p>)}
                    <hr />
                    <p><DraftText text={draft.whereas} /></p>
                    <hr />
                    {draft.clauses.map(([heading, body], i) => (
                      <div className="clause" key={heading}>
                        <b>{i + 1}. {heading}</b>
                        <span><DraftText text={body} /></span>
                      </div>
                    ))}
                    <hr />
                    {draft.execution.map((p, i) => <p key={i}><DraftText text={p} /></p>)}
                  </div>
                </div>

                <div
                  className="agd-privacy-shield"
                  role="alert"
                  onClick={() => releaseShield(true)}
                >
                  <svg viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect x="3" y="11" width="18" height="11" rx="2" />
                    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                  </svg>
                  <strong>Document Hidden</strong>
                  <span>{shieldReason}</span>
                </div>
              </div>
              <div className="agd-print-blocked">Printing is disabled. Complete your order to receive the official document.</div>
            </div>
          )}
        </div>
      </section>
    </>
  )
}
