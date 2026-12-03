import React, { useState, useRef, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { COMPANY } from '../data/company'

const CONSTELLATION_STYLES = `
/* ─── Interactive 360° Visual Constellation ─── */
.ld-constellation-wrap {
  position: relative;
  width: 100%;
  max-width: 620px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  perspective: 1000px;
  z-index: 2;
  box-sizing: border-box;
}

/* Ambient Backlight */
.ld-constellation-ambient {
  position: absolute;
  inset: -10px;
  background: radial-gradient(circle at 50% 50%, rgba(33, 150, 243, 0.16) 0%, rgba(124, 77, 255, 0.12) 40%, rgba(56, 189, 248, 0.04) 65%, transparent 80%);
  filter: blur(40px);
  pointer-events: none;
  z-index: 0;
  border-radius: 50%;
}

/* Constellation Stage */
.ld-constellation-stage {
  position: relative;
  width: 100%;
  height: 460px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: transform 0.2s cubic-bezier(0.16, 1, 0.3, 1);
}

/* SVG Circuit & Orbital Geometry */
.ld-constellation-svg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 1;
}

/* Center Node: LauncherDesk HQ */
.ld-center-hub {
  position: relative;
  z-index: 4;
  width: 154px;
  height: 154px;
  border-radius: 50%;
  background: radial-gradient(circle at 35% 30%, #161F2E 0%, #0F1622 70%, #0A0E14 100%);
  border: 1.5px solid rgba(56, 189, 248, 0.4);
  box-shadow:
    0 0 35px rgba(33, 150, 243, 0.28),
    0 12px 30px rgba(0, 0, 0, 0.65),
    inset 0 1px 2px rgba(255, 255, 255, 0.25);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 12px;
  box-sizing: border-box;
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  animation: ldHubPulse 4s ease-in-out infinite alternate;
}
.ld-center-logo-pill {
  width: 38px;
  height: 38px;
  border-radius: 10px;
  background: #ffffff;
  padding: 4px;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 4px 12px rgba(33, 150, 243, 0.35);
  margin-bottom: 6px;
}
.ld-center-logo-img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  display: block;
}
.ld-center-title {
  font-size: 13px;
  font-weight: 800;
  color: #1F3C5C;
  background: rgba(255, 255, 255, 0.96);
  padding: 2px 10px;
  border-radius: 6px;
  letter-spacing: -0.01em;
  line-height: 1.25;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.25);
}
.ld-center-tag {
  font-size: 9.5px;
  color: #38BDF8;
  font-weight: 600;
  margin-top: 2px;
  letter-spacing: 0.04em;
  text-transform: uppercase;
}
.ld-center-badge {
  font-size: 8.5px;
  font-weight: 700;
  color: #E2E8F0;
  background: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.12);
  padding: 2px 7px;
  border-radius: 999px;
  margin-top: 5px;
  white-space: nowrap;
}

/* 4 Orbiting Real Pillars */
.ld-orbit-node {
  position: absolute;
  z-index: 3;
  width: 200px;
  padding: 12px 14px;
  background: linear-gradient(145deg, rgba(22, 27, 34, 0.92) 0%, rgba(16, 23, 34, 0.95) 100%);
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: 14px;
  box-shadow:
    0 12px 28px rgba(0, 0, 0, 0.45),
    0 2px 10px rgba(33, 150, 243, 0.08),
    inset 0 1px 1px rgba(255, 255, 255, 0.12);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  text-decoration: none;
  cursor: pointer;
  transition: all 0.22s cubic-bezier(0.16, 1, 0.3, 1);
  box-sizing: border-box;
}
.ld-orbit-node:hover,
.ld-orbit-node.active {
  transform: scale(1.04);
  border-color: rgba(56, 189, 248, 0.5);
  box-shadow:
    0 16px 36px rgba(0, 0, 0, 0.55),
    0 0 20px rgba(56, 189, 248, 0.25),
    inset 0 1px 1px rgba(255, 255, 255, 0.2);
}

/* Positioning of 4 nodes */
/* Top-Left: Launch */
.ld-node-launch {
  top: 14px;
  left: 8px;
}
/* Top-Right: Comply */
.ld-node-comply {
  top: 14px;
  right: 8px;
}
/* Bottom-Left: Legal */
.ld-node-legal {
  bottom: 14px;
  left: 8px;
}
/* Bottom-Right: Scale */
.ld-node-scale {
  bottom: 14px;
  right: 8px;
}

/* Node Internal Details */
.ld-node-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 6px;
}
.ld-node-icon-box {
  display: flex;
  align-items: center;
  gap: 7px;
}
.ld-node-icon {
  font-size: 15px;
}
.ld-node-title {
  font-size: 12.5px;
  font-weight: 800;
  color: #FFFFFF;
  letter-spacing: -0.01em;
}
.ld-node-badge {
  font-size: 9px;
  font-weight: 700;
  padding: 2px 6px;
  border-radius: 4px;
  white-space: nowrap;
}
.ld-badge-blue {
  color: #38BDF8;
  background: rgba(56, 189, 248, 0.12);
  border: 1px solid rgba(56, 189, 248, 0.25);
}
.ld-badge-green {
  color: #34D399;
  background: rgba(16, 185, 129, 0.12);
  border: 1px solid rgba(16, 185, 129, 0.25);
}
.ld-badge-purple {
  color: #C084FC;
  background: rgba(192, 132, 252, 0.12);
  border: 1px solid rgba(192, 132, 252, 0.25);
}
.ld-badge-amber {
  color: #FCD34D;
  background: rgba(245, 158, 11, 0.12);
  border: 1px solid rgba(245, 158, 11, 0.25);
}

.ld-node-services {
  font-size: 10.5px;
  color: #CBD5E1;
  line-height: 1.35;
  margin-bottom: 6px;
}
.ld-node-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-top: 5px;
  border-top: 1px solid rgba(255, 255, 255, 0.06);
  font-size: 10px;
}
.ld-node-price {
  font-weight: 700;
  color: #FCD34D;
}
.ld-node-action {
  color: #38BDF8;
  font-weight: 600;
  display: inline-flex;
  align-items: center;
  gap: 3px;
}

/* Real Trust Strip Underneath */
.ld-constellation-trust {
  position: relative;
  margin: 10px auto 0;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 6px 8px;
  padding: 6px 14px;
  background: rgba(16, 23, 34, 0.88);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 999px;
  font-size: 10px;
  color: #CBD5E1;
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.35);
  z-index: 5;
  width: max-content;
  max-width: 100%;
  box-sizing: border-box;
  text-align: center;
}
.ld-constellation-trust > span {
  white-space: nowrap;
}
.ld-constellation-trust-dot {
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: #38BDF8;
  flex-shrink: 0;
}

/* Animations */
@keyframes ldHubPulse {
  0% {
    box-shadow: 0 0 25px rgba(33, 150, 243, 0.22), 0 10px 24px rgba(0,0,0,0.65);
    border-color: rgba(56, 189, 248, 0.35);
  }
  100% {
    box-shadow: 0 0 45px rgba(124, 77, 255, 0.35), 0 14px 34px rgba(0,0,0,0.75);
    border-color: rgba(124, 77, 255, 0.5);
  }
}
@keyframes ldDash {
  to {
    stroke-dashoffset: -20;
  }
}

.ld-circuit-ray {
  stroke-dasharray: 4 4;
  animation: ldDash 1.2s linear infinite;
}

/* ─── Responsive Breakpoints ─── */
@media (max-width: 1199px) {
  .ld-constellation-wrap {
    max-width: 540px;
  }
  .ld-constellation-stage {
    height: 430px;
  }
  .ld-orbit-node {
    width: 172px;
    padding: 10px 11px;
  }
  .ld-node-title {
    font-size: 11.5px;
  }
  .ld-node-badge {
    font-size: 8px;
    padding: 2px 5px;
  }
  .ld-node-services {
    font-size: 9.5px;
  }
  .ld-center-hub {
    width: 128px;
    height: 128px;
    padding: 10px;
  }
}

@media (max-width: 1024px) {
  .ld-constellation-wrap {
    max-width: 520px;
  }
  .ld-constellation-stage {
    height: 420px;
  }
  .ld-orbit-node {
    width: 162px;
    padding: 9px 10px;
  }
  .ld-center-hub {
    width: 122px;
    height: 122px;
    padding: 8px;
  }
}

@media (max-width: 767px) {
  .ld-constellation-wrap {
    max-width: 100%;
    height: auto;
    min-height: unset;
    margin-top: 14px;
    padding-bottom: 12px;
    flex-direction: column !important;
  }
  .ld-constellation-stage {
    display: flex;
    flex-direction: column;
    align-items: center;
    height: auto;
    gap: 10px;
    width: 100%;
  }
  .ld-constellation-svg {
    display: none; /* Flow cleanly as cards on mobile */
  }
  .ld-center-hub {
    position: relative;
    width: 100%;
    max-width: 360px;
    height: auto;
    border-radius: 14px;
    padding: 14px 16px;
    margin-bottom: 4px;
    flex-direction: column;
    align-items: center;
    gap: 5px;
    text-align: center;
    box-sizing: border-box;
  }
  .ld-center-logo-pill {
    margin-bottom: 2px;
    flex-shrink: 0;
  }
  .ld-orbit-node {
    position: relative;
    top: auto !important;
    left: auto !important;
    right: auto !important;
    bottom: auto !important;
    width: 100%;
    max-width: 360px;
  }
  .ld-constellation-trust {
    position: relative !important;
    bottom: auto !important;
    left: auto !important;
    transform: none !important;
    margin: 14px auto 0 !important;
    flex-direction: column !important;
    gap: 4px !important;
    border-radius: 12px !important;
    text-align: center !important;
    white-space: normal !important;
    width: 100% !important;
    max-width: 360px !important;
  }
  .ld-constellation-trust-dot {
    display: none;
  }
}
`

// Real LauncherDesk verified pillars
const PILLARS = [
  {
    id: 'launch',
    title: '01. Launch',
    icon: '🏢',
    badge: 'MCA Compliant',
    badgeClass: 'ld-badge-blue',
    services: 'Private Limited • LLP • OPC • Startup India',
    price: 'From ₹4,500',
    className: 'ld-node-launch',
    href: '/services/private-limited-company-registration',
    rayX: 110,
    rayY: 85,
  },
  {
    id: 'comply',
    title: '02. Comply',
    icon: '📊',
    badge: 'Statutory Filings',
    badgeClass: 'ld-badge-green',
    services: 'GST Registration • MSME • ROC • Accounting',
    price: 'From ₹1,499',
    className: 'ld-node-comply',
    href: '/services/gst-registration',
    rayX: 510,
    rayY: 85,
  },
  {
    id: 'legal',
    title: '03. Legal',
    icon: '⚖️',
    badge: 'Digital E-Stamp',
    badgeClass: 'ld-badge-purple',
    services: 'E-Stamp Paper • Trademark • Commercial Contracts',
    price: 'Same-Day Delivery',
    className: 'ld-node-legal',
    href: '/estamp',
    rayX: 110,
    rayY: 395,
  },
  {
    id: 'scale',
    title: '04. Scale',
    icon: '📍',
    badge: 'Bengaluru CBD',
    badgeClass: 'ld-badge-amber',
    services: 'Virtual Office • Web & App Tech • WhatsApp API',
    price: 'Koramangala Address',
    className: 'ld-node-scale',
    href: '/virtual-office',
    rayX: 510,
    rayY: 395,
  },
]

export default function HeroVisual() {
  const [activePillar, setActivePillar] = useState(null)
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })
  const stageRef = useRef(null)

  // Gentle micro-parallax tilt on mouse move
  const handleMouseMove = (e) => {
    if (!stageRef.current || typeof window === 'undefined' || window.innerWidth < 1024) return
    const rect = stageRef.current.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width - 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5
    setMousePos({ x: -(y * 5), y: x * 5 })
  }

  const handleMouseLeave = () => {
    setMousePos({ x: 0, y: 0 })
  }

  return (
    <>
      <style>{CONSTELLATION_STYLES}</style>
      <div className="ld-constellation-wrap">
        {/* Soft Ambient Glow */}
        <div className="ld-constellation-ambient" />

        <div
          ref={stageRef}
          className="ld-constellation-stage"
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          style={{
            transform: `rotateX(${mousePos.x}deg) rotateY(${mousePos.y}deg)`,
          }}
        >
          {/* Circuit Connection Rays linking Central Hub to 4 Real Pillars */}
          <svg
            className="ld-constellation-svg"
            viewBox="0 0 620 480"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="ray-grad-blue" x1="50%" y1="50%" x2="0%" y2="0%">
                <stop offset="0%" stopColor="#2196F3" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#38BDF8" stopOpacity="0.2" />
              </linearGradient>
              <linearGradient id="ray-grad-green" x1="50%" y1="50%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#2196F3" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#10B981" stopOpacity="0.2" />
              </linearGradient>
              <linearGradient id="ray-grad-purple" x1="50%" y1="50%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#7C4DFF" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#A855F7" stopOpacity="0.2" />
              </linearGradient>
              <linearGradient id="ray-grad-amber" x1="50%" y1="50%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#7C4DFF" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#F59E0B" stopOpacity="0.2" />
              </linearGradient>
            </defs>

            {/* Orbiting concentric ring guides */}
            <circle cx="310" cy="240" r="170" stroke="rgba(255,255,255,0.05)" strokeWidth="1" strokeDasharray="4 6" />
            <circle cx="310" cy="240" r="230" stroke="rgba(255,255,255,0.03)" strokeWidth="1" strokeDasharray="6 8" />

            {/* Top-Left: Launch */}
            <line x1="310" y1="240" x2="140" y2="80" stroke="url(#ray-grad-blue)" strokeWidth="1.5" className="ld-circuit-ray" />
            <circle cx="140" cy="80" r="3" fill="#38BDF8" />

            {/* Top-Right: Comply */}
            <line x1="310" y1="240" x2="480" y2="80" stroke="url(#ray-grad-green)" strokeWidth="1.5" className="ld-circuit-ray" />
            <circle cx="480" cy="80" r="3" fill="#10B981" />

            {/* Bottom-Left: Legal */}
            <line x1="310" y1="240" x2="140" y2="400" stroke="url(#ray-grad-purple)" strokeWidth="1.5" className="ld-circuit-ray" />
            <circle cx="140" cy="400" r="3" fill="#C084FC" />

            {/* Bottom-Right: Scale */}
            <line x1="310" y1="240" x2="480" y2="400" stroke="url(#ray-grad-amber)" strokeWidth="1.5" className="ld-circuit-ray" />
            <circle cx="480" cy="400" r="3" fill="#F59E0B" />
          </svg>

          {/* ── Center Node: LauncherDesk HQ ── */}
          <div className="ld-center-hub">
            <div className="ld-center-logo-pill">
              <img src="/apple-touch-icon.png" alt="LauncherDesk Logo" className="ld-center-logo-img" />
            </div>
            <div className="ld-center-title">LauncherDesk</div>
            <div className="ld-center-tag">Business HQ</div>
            <div className="ld-center-badge">One Point of Contact</div>
          </div>

          {/* ── 4 Orbiting Real Pillars ── */}
          {PILLARS.map((p) => (
            <Link
              key={p.id}
              to={p.href}
              className={`ld-orbit-node ${p.className} ${activePillar === p.id ? 'active' : ''}`}
              onMouseEnter={() => setActivePillar(p.id)}
              onMouseLeave={() => setActivePillar(null)}
            >
              <div className="ld-node-head">
                <div className="ld-node-icon-box">
                  <span className="ld-node-icon">{p.icon}</span>
                  <span className="ld-node-title">{p.title}</span>
                </div>
                <span className={`ld-node-badge ${p.badgeClass}`}>{p.badge}</span>
              </div>
              <div className="ld-node-services">{p.services}</div>
              <div className="ld-node-footer">
                <span className="ld-node-price">{p.price}</span>
                <span className="ld-node-action">
                  Explore <span aria-hidden="true">→</span>
                </span>
              </div>
            </Link>
          ))}
        </div>

        {/* ── Real Verified Trust Strip ── */}
        <div className="ld-constellation-trust">
          <span>{COMPANY.legalName}</span>
          <span className="ld-constellation-trust-dot" />
          <span>CIN: {COMPANY.cin}</span>
          <span className="ld-constellation-trust-dot" />
          <span>Koramangala, Bengaluru</span>
          <span className="ld-constellation-trust-dot" />
          <span style={{ color: '#38BDF8', fontWeight: 600 }}>MSME Registered</span>
        </div>
      </div>
    </>
  )
}
