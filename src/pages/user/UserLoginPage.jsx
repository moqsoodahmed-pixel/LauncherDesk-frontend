import { useState, useEffect, useCallback, useRef } from 'react'
import { useNavigate, useLocation, Link } from 'react-router-dom'
import { useUserAuth } from '../../context/UserAuthContext'
import { usePortalAuth } from '../../context/PortalAuthContext'
import { useAdminAuth } from '../../context/AdminAuthContext'
import { useSalesAuth } from '../../context/SalesAuthContext'
import { usePartnerAuth } from '../../context/PartnerAuthContext'
import { canRoleOpen, normalizeRole } from '../../routes/guards'
import { fetchApi } from '../../config/api'
import logoImg from '../../assets/launcherdesk-logo-transparent.png'

const GOOGLE_CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID || '770054467822-jgp4sk217pf9tunkifigfvj3ermu7fr4.apps.googleusercontent.com'
const MICROSOFT_CLIENT_ID = import.meta.env.VITE_MICROSOFT_CLIENT_ID || ''

/* ─── Styles ─────────────────────────────────────────────────────────────── */
const S = `
.ul-wrap {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: radial-gradient(1000px 600px at 50% -10%, rgba(30, 111, 251, 0.22), transparent 70%),
              radial-gradient(800px 500px at 15% 100%, rgba(139, 92, 246, 0.16), transparent 60%),
              radial-gradient(600px 400px at 85% 90%, rgba(30, 111, 251, 0.12), transparent 60%),
              linear-gradient(155deg, #06090F 0%, #0A0D14 45%, #0E131F 100%);
  padding: 36px 20px;
  position: relative;
  overflow: hidden;
}
.ul-wrap::before {
  content: '';
  position: absolute;
  inset: 0;
  pointer-events: none;
  background-image: linear-gradient(rgba(255,255,255,.03) 1px, transparent 1px),
                    linear-gradient(90deg, rgba(255,255,255,.03) 1px, transparent 1px);
  background-size: 44px 44px;
}
.ul-ambient-orb-1 {
  position: absolute; width: 420px; height: 420px; border-radius: 50%;
  background: radial-gradient(circle, rgba(30, 111, 251, 0.20) 0%, transparent 70%);
  top: 10%; left: 8%; pointer-events: none; filter: blur(50px);
}
.ul-ambient-orb-2 {
  position: absolute; width: 380px; height: 380px; border-radius: 50%;
  background: radial-gradient(circle, rgba(139, 92, 246, 0.16) 0%, transparent 70%);
  bottom: 12%; right: 10%; pointer-events: none; filter: blur(50px);
}
.ul-card {
  background: rgba(18, 26, 44, 0.78);
  backdrop-filter: blur(28px);
  -webkit-backdrop-filter: blur(28px);
  border: 1px solid rgba(255, 255, 255, 0.10);
  border-radius: 24px;
  width: 100%;
  max-width: 460px;
  padding: 40px 36px;
  box-shadow: 0 32px 80px -16px rgba(0,0,0,.75), 0 0 32px rgba(30,111,251,0.18);
  position: relative;
  z-index: 2;
  animation: cardFadeUp .3s cubic-bezier(.16,1,.3,1);
}
@keyframes cardFadeUp {
  from { opacity: 0; transform: translateY(14px) scale(.98); }
  to   { opacity: 1; transform: translateY(0)    scale(1);   }
}
.ul-tabs {
  display: grid; grid-template-columns: 1fr 1fr; gap: 4px;
  background: rgba(255, 255, 255, 0.05); border: 1px solid rgba(255, 255, 255, 0.08); border-radius: 12px; padding: 4px; margin-bottom: 24px;
}
.ul-tab {
  padding: 10px; border: none; border-radius: 9px; font-family: inherit;
  font-size: 13.5px; font-weight: 700; cursor: pointer;
  transition: all .18s cubic-bezier(.2,.7,.3,1); background: transparent; color: #94A3B8;
}
.ul-tab.active { background: rgba(30, 111, 251, 0.22); color: #38BDF8; border: 1px solid rgba(56, 189, 248, 0.3); box-shadow: 0 2px 8px rgba(0,0,0,.3); }
.ul-field { display: flex; flex-direction: column; gap: 6px; margin-bottom: 18px; }
.ul-field label {
  font-size: 11.5px; font-weight: 800; color: #CBD5E1;
  text-transform: uppercase; letter-spacing: .06em;
  display: flex; align-items: center; flex-wrap: wrap;
}
.ul-field input {
  border: 1px solid rgba(255, 255, 255, 0.10); border-radius: 11px; padding: 0 16px;
  height: 48px; font-size: 14.5px; color: #F8FAFC; outline: none;
  font-family: inherit; transition: border-color .18s, box-shadow .18s, background .18s;
  background: rgba(255, 255, 255, 0.04); box-sizing: border-box; width: 100%;
}
.ul-field input:focus {
  border-color: #38BDF8; box-shadow: 0 0 0 3.5px rgba(56, 189, 248, 0.20); background: rgba(255, 255, 255, 0.08);
}
.ul-pw-wrap { position: relative; width: 100%; display: flex; align-items: center; }
.ul-pw-wrap input { padding-right: 44px !important; }
.ul-pw-toggle {
  position: absolute; right: 12px; top: 50%; transform: translateY(-50%);
  background: transparent; border: none; color: #94A3B8; cursor: pointer;
  padding: 4px; display: flex; align-items: center; justify-content: center;
  transition: color .15s ease; outline: none;
}
.ul-pw-toggle:hover { color: #F8FAFC; }
.ul-opt-text { font-weight: 400; text-transform: none; font-size: 11px; color: #94A3B8; margin-left: 6px; letter-spacing: normal; }
.ul-agree-row {
  display: flex; align-items: flex-start; gap: 10px; margin: 16px 0 20px;
  font-size: 12.5px; color: #94A3B8; line-height: 1.45;
}
.ul-agree-row input[type="checkbox"] {
  width: 16px; height: 16px; margin-top: 2px; border-radius: 4px;
  border: 1.5px solid rgba(255, 255, 255, 0.2); accent-color: #1E6FFB; cursor: pointer; flex-shrink: 0;
}
.ul-agree-row label { cursor: pointer; font-size: 12.5px; color: #94A3B8; font-weight: 500; user-select: none; }
.ul-agree-row a { color: #38BDF8; text-decoration: none; font-weight: 600; }
.ul-agree-row a:hover { text-decoration: underline; }
.ul-submit {
  width: 100%; height: 50px;
  background: linear-gradient(135deg, #1E6FFB 0%, #8B5CF6 100%);
  color: #FFFFFF; border: none; border-radius: 12px; font-size: 15px; font-weight: 800;
  cursor: pointer; font-family: inherit; margin-top: 4px;
  transition: all .25s cubic-bezier(.16,1,.3,1);
  box-shadow: 0 8px 24px -4px rgba(30, 111, 251, 0.45);
  display: flex; align-items: center; justify-content: center; gap: 8px;
}
.ul-submit:hover { transform: translateY(-2px); box-shadow: 0 14px 32px -4px rgba(30, 111, 251, 0.65), 0 0 16px rgba(139, 92, 246, 0.35); }
.ul-submit:active { transform: translateY(0.5px) scale(.985); }
.ul-submit:disabled { opacity: .65; cursor: not-allowed; transform: none; }
.ul-err {
  background: rgba(244, 63, 94, 0.12); border: 1px solid rgba(244, 63, 94, 0.3); border-radius: 11px;
  padding: 12px 16px; font-size: 13px; color: #FB7185; margin-bottom: 18px;
  line-height: 1.5; display: flex; align-items: center; gap: 8px;
}
.ul-divider {
  display: flex; align-items: center; text-align: center; color: #64748B;
  font-size: 11px; font-weight: 800; text-transform: uppercase; letter-spacing: .08em;
  margin: 22px 0 16px; gap: 12px;
}
.ul-divider::before, .ul-divider::after { content: ''; flex: 1; height: 1px; background: rgba(255, 255, 255, 0.08); }
.ul-or-divider {
  display: flex; align-items: center; text-align: center; color: #64748B;
  font-size: 12px; font-weight: 500; margin: 24px 0 18px; gap: 14px;
}
.ul-or-divider::before, .ul-or-divider::after { content: ''; flex: 1; height: 1px; background: rgba(255, 255, 255, 0.08); }
.ul-partner-row { text-align: center; font-size: 13px; color: #94A3B8; margin-bottom: 12px; }
.ul-partner-link { color: #38BDF8; font-weight: 700; text-decoration: none; margin-left: 4px; transition: color .15s; }
.ul-partner-link:hover { text-decoration: underline; color: #8B5CF6; }
.ul-back-row { text-align: center; font-size: 12.5px; color: #64748B; margin-top: 6px; }
.ul-back-link { color: #64748B; text-decoration: none; transition: color .15s ease; }
.ul-back-link:hover { color: #38BDF8; }
.ul-social-section { text-align: center; margin-bottom: 6px; }
.ul-social-row { display: flex; align-items: center; justify-content: center; gap: 14px; }
.ul-social-icon-btn {
  display: inline-flex; align-items: center; justify-content: center; gap: 10px;
  flex: 1; height: 48px; background: rgba(255, 255, 255, 0.04); border: 1px solid rgba(255, 255, 255, 0.10);
  border-radius: 12px; cursor: pointer; transition: all .18s cubic-bezier(.2,.7,.3,1);
  outline: none; font-family: inherit; font-size: 13.5px; font-weight: 700; color: #F8FAFC;
  box-shadow: 0 1px 3px rgba(0,0,0,.3);
}
.ul-social-icon-btn:hover { background: rgba(255, 255, 255, 0.08); border-color: rgba(56, 189, 248, 0.35); transform: translateY(-1.5px); box-shadow: 0 8px 20px rgba(0,0,0,.4); }
.ul-social-icon-btn:active { transform: scale(.97); }
.ul-social-icon-btn:disabled { opacity: .5; cursor: not-allowed; transform: none; }
.ul-social-icon-btn:focus-visible { border-color: #38BDF8; box-shadow: 0 0 0 3px rgba(56, 189, 248, 0.25); }

/* ── Forgot password ── */
.ul-forgot { display: flex; justify-content: flex-end; margin-top: -8px; margin-bottom: 14px; }
.ul-forgot a { font-size: 12.5px; color: #38BDF8; text-decoration: none; font-weight: 600; }
.ul-forgot a:hover { text-decoration: underline; color: #8B5CF6; }
.ul-fp-back {
  display: inline-flex; align-items: center; gap: 6px; font-size: 13px; color: #94A3B8;
  cursor: pointer; background: none; border: none; font-family: inherit;
  padding: 0; margin-bottom: 16px; transition: color .15s;
}
.ul-fp-back:hover { color: #38BDF8; }
.ul-fp-ok {
  background: rgba(16, 185, 129, 0.12); border: 1px solid rgba(16, 185, 129, 0.3); border-radius: 11px;
  padding: 14px 16px; font-size: 13.5px; color: #34D399; margin-bottom: 16px;
  display: flex; align-items: flex-start; gap: 10px; line-height: 1.5;
}

/* ── Demo Accounts Section ── */
.ul-demo-container {
  margin-top: 24px;
  background: rgba(30, 111, 251, 0.04);
  border: 1px solid rgba(56, 189, 248, 0.20);
  border-radius: 16px;
  padding: 16px 14px;
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
}
.ul-demo-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 8px;
}
.ul-demo-title {
  display: flex;
  align-items: center;
  gap: 7px;
  font-size: 11.5px;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: .08em;
  color: #38BDF8;
}
.ul-demo-badge {
  background: rgba(56, 189, 248, 0.15);
  border: 1px solid rgba(56, 189, 248, 0.3);
  color: #38BDF8;
  font-size: 10px;
  font-weight: 700;
  padding: 2px 7px;
  border-radius: 6px;
}
.ul-demo-sub {
  font-size: 11.5px;
  color: #94A3B8;
  margin-bottom: 12px;
  line-height: 1.4;
}
.ul-demo-grid {
  display: flex;
  flex-direction: column;
  gap: 7px;
}
.ul-demo-btn {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 10px;
  padding: 9px 12px;
  color: #F8FAFC;
  cursor: pointer;
  font-family: inherit;
  text-align: left;
  transition: all 0.2s cubic-bezier(.16,1,.3,1);
  width: 100%;
}
.ul-demo-btn:hover {
  background: rgba(30, 111, 251, 0.12);
  border-color: rgba(56, 189, 248, 0.4);
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.25);
}
.ul-demo-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
  transform: none;
}
.ul-demo-btn-left {
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
}
.ul-demo-role-tag {
  font-size: 9.5px;
  font-weight: 700;
  padding: 3px 7px;
  border-radius: 5px;
  letter-spacing: .04em;
  text-transform: uppercase;
  flex-shrink: 0;
}
.ul-demo-btn-name {
  font-size: 12.5px;
  font-weight: 700;
  color: #F8FAFC;
  display: block;
}
.ul-demo-btn-email {
  font-size: 11px;
  color: #94A3B8;
  display: block;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.ul-demo-btn-action {
  font-size: 11.5px;
  font-weight: 700;
  color: #38BDF8;
  display: flex;
  align-items: center;
  gap: 4px;
  flex-shrink: 0;
}

@media(max-width: 480px) {
  .ul-card { padding: 32px 22px; border-radius: 20px; }
  .ul-wrap { padding: 20px 14px; }
  .ul-field input { font-size: 16px; }
  .ul-ambient-orb-1, .ul-ambient-orb-2 { width: 240px; height: 240px; }
}
@media(max-width: 360px) {
  .ul-card { padding: 26px 16px; }
  .ul-social-row { flex-direction: column; gap: 10px; }
  .ul-social-icon-btn { width: 100%; flex: none; }
}
@keyframes spin { to { transform: rotate(360deg); } }
`

/* ─── Eye icon ───────────────────────────────────────────────────────────── */
function EyeIcon({ open }) {
  return open
    ? <svg viewBox="0 0 24 24" width={18} height={18} fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" /><circle cx="12" cy="12" r="3" />
    </svg>
    : <svg viewBox="0 0 24 24" width={18} height={18} fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
      <path d="M9.88 9.88a3 3 0 1 0 4.24 4.24" />
      <path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68" />
      <path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61" />
      <line x1="2" y1="2" x2="22" y2="22" />
    </svg>
}

/* ─── Spinner ────────────────────────────────────────────────────────────── */
const Spinner = ({ color = '#fff' }) => (
  <span style={{ width: 18, height: 18, border: `2px solid ${color}40`, borderTopColor: color, borderRadius: '50%', display: 'inline-block', animation: 'spin .7s linear infinite' }} />
)

/* ─── Social login helper ────────────────────────────────────────────────── */
async function socialLogin(provider, payload, setLocalErr, openSessionFn) {
  try {
    const body = typeof payload === 'string' ? { token: payload } : payload
    const res = await fetchApi(`/auth/${provider}-token`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    })
    const data = await res.json()
    if (!data.success) { setLocalErr(data.message || `${provider} login failed`); return }
    if (typeof openSessionFn !== 'function') {
      setLocalErr('Authentication error. Please refresh and try again.')
      return
    }
    openSessionFn({ ...data, role: data.role || data.user?.role })
  } catch (err) {
    setLocalErr(`${provider} login failed: ${err?.message || 'Please try again.'}`)
  }
}

/* ═══════════════════════════════════════════════════════════════════════════ */
export default function UserLoginPage() {
  const { login, register, loginWithToken, error, setError, loading, isLoggedIn, user } = useUserAuth()
  const { setFromLogin: setPortalUser, user: portalUser, isLoading: portalAuthLoading } = usePortalAuth()
  const adminAuth = useAdminAuth()
  const salesAuth = useSalesAuth()
  const partnerAuth = usePartnerAuth()
  const navigate = useNavigate()
  const location = useLocation()
  // Accept any internal path as a return destination.
  // Reject external URLs, empty strings, and bare /user/login to avoid loops.
  // Fallback is determined by the user's role.
  const rawFrom  = location.state?.from
  const isValidInternalPath = typeof rawFrom === 'string' &&
    rawFrom.startsWith('/') &&
    !rawFrom.startsWith('//') &&
    rawFrom !== '/user/login' &&
    rawFrom !== '/user/register'

  // Fallback homes, used only when re-visiting this page with an existing session
  // (a fresh login always uses the `redirect` the backend returns).
  const ROLE_HOME = {
    user:        '/client/dashboard',
    admin:       '/admin/dashboard',
    sales:       '/sales/dashboard',
    partner:     '/partner/dashboard',
    SUPER_ADMIN: '/super-admin/dashboard',
    ADMIN:       '/admin/dashboard',
    CLIENT:      '/client/dashboard',
  }

  // Only return to `from` when it is a public page or inside the role's own workspace;
  // otherwise e.g. a customer sent here from /client/* would bounce back and forth.
  const destinationFor = (role, backendRedirect) =>
    (isValidInternalPath && canRoleOpen(role, rawFrom)) ? rawFrom : (backendRedirect || ROLE_HOME[role] || '/client/dashboard')

  const effectiveRole = portalUser?.role || user?.role
  const from = destinationFor(effectiveRole)

  const [tab, setTab] = useState(location.state?.tab || 'login')
  const [view, setView] = useState('main')   // 'main' | 'forgot'
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '', confirmPassword: '', agreedToTerms: false })
  const [showPw, setShowPw] = useState(false)
  const [showConf, setShowConf] = useState(false)
  const [localErr, setLocalErr] = useState('')
  const [socialLoading, setSocialLoading] = useState('')
  const [demoLoading, setDemoLoading] = useState(null)

  // Forgot password
  const [fpEmail, setFpEmail] = useState('')
  const [fpLoading, setFpLoading] = useState(false)
  const [fpSent, setFpSent] = useState(false)
  const [fpErr, setFpErr] = useState('')

  const DEMO_ACCOUNTS = [
    {
      role: 'CLIENT',
      label: 'Client / Customer',
      workspace: 'Client Portal',
      email: 'client@launcherdesk.test',
      password: 'Client@2026',
      tagColor: '#38BDF8',
      tagBg: 'rgba(56, 189, 248, 0.14)',
    },
    {
      role: 'ADMIN',
      label: 'Portal Admin',
      workspace: 'Admin Portal',
      email: 'portaladmin@launcherdesk.test',
      password: 'PortalAdmin@2026',
      tagColor: '#A78BFA',
      tagBg: 'rgba(167, 139, 250, 0.14)',
    },
    {
      role: 'SUPER_ADMIN',
      label: 'Super Admin',
      workspace: 'Super Admin Portal',
      email: 'superadmin@launcherdesk.test',
      password: 'SuperAdmin@2026',
      tagColor: '#F472B6',
      tagBg: 'rgba(244, 114, 182, 0.14)',
    },
    {
      role: 'partner',
      label: 'Partner Co',
      workspace: 'Partner Portal',
      email: 'partner@launcherdesk.test',
      password: 'Partner@2026',
      tagColor: '#34D399',
      tagBg: 'rgba(52, 211, 153, 0.14)',
    },
    {
      role: 'sales',
      label: 'Sales Rep',
      workspace: 'Sales CRM',
      email: 'sales@launcherdesk.test',
      password: 'Sales@2026',
      tagColor: '#FBBF24',
      tagBg: 'rgba(251, 191, 36, 0.14)',
    },
  ]

  async function handleDemoLogin(account) {
    setLocalErr('')
    if (setError) setError('')
    setForm(f => ({ ...f, email: account.email, password: account.password }))
    setDemoLoading(account.role)
    try {
      const res = await login(account.email, account.password)
      if (!res?.success) {
        setLocalErr(res?.message || 'Login failed')
        return
      }
      openSession(res)
    } catch (err) {
      setLocalErr(err.message || 'Demo login failed')
    } finally {
      setDemoLoading(null)
    }
  }

  /**
   * Open the session for whatever role the BACKEND returned and go to its workspace.
   * One login for every role — no second login page, no frontend role guessing.
   */
  function openSession(res) {
    const rawUser = res.user || res.data?.user
    const role = res.role || rawUser?.role || res.data?.role
    const normalized = normalizeRole(role)
    const isPortal = res.userType === 'portal' || ['SUPER_ADMIN', 'ADMIN', 'CLIENT'].includes(normalized)

    if (isPortal) {
      const portalRole = normalized
      const mappedUser = { ...rawUser, role: portalRole }
      const portalToken = res.accessToken || res.data?.accessToken || res.token || res.data?.token
      const refreshToken = res.refreshToken || res.data?.refreshToken
      if (res.token || portalToken) {
        localStorage.setItem('ld_user_token', res.token || portalToken)
        localStorage.setItem('ld_user_data', JSON.stringify(mappedUser))
        localStorage.setItem('portal_access_token', res.token || portalToken)
      }
      if (refreshToken) {
        localStorage.setItem('portal_refresh_token', refreshToken)
      }
      setPortalUser({
        user: mappedUser,
        accessToken: portalToken,
        refreshToken,
      })
      navigate(destinationFor(portalRole, res.redirect || res.redirectTo), { replace: true })
      return
    } else if (role === 'sales') {
      salesAuth.loginWithToken(res.token, res.user)
    } else if (role === 'partner') {
      partnerAuth.loginWithToken(res.token, res.partner || null)
    } else {
      loginWithToken(res.token, res.user)
      if (res.token && res.user) {
        const mappedUser = { ...res.user, role: 'CLIENT' }
        localStorage.setItem('portal_access_token', res.token)
        localStorage.setItem('portal_user', JSON.stringify(mappedUser))
        setPortalUser({
          user: mappedUser,
          accessToken: res.token,
        })
      }
    }
    navigate(destinationFor(role, res.redirect || res.redirectTo), { replace: true })
  }

  // Keep a ref so OAuth callbacks always call the latest openSession
  const openSessionRef = useRef(openSession)
  useEffect(() => { openSessionRef.current = openSession })

  // Already signed in (any role)? Go straight to that workspace instead of showing the form.
  useEffect(() => {
    if (portalAuthLoading) return
    if (portalUser) navigate(destinationFor(portalUser.role), { replace: true })
    else if (adminAuth?.isLoggedIn) {
      const adminEmail = (adminAuth.user?.email || '').toLowerCase()
      const adminRole = ['moqsood.ahmed@gmail.com', 'moqsood@launcherdesk.com'].includes(adminEmail) ? 'SUPER_ADMIN' : normalizeRole(adminAuth.user?.role || 'ADMIN')
      navigate(destinationFor(adminRole), { replace: true })
    }
    else if (salesAuth?.isLoggedIn) navigate(destinationFor('sales'), { replace: true })
    else if (partnerAuth?.isLoggedIn) navigate(destinationFor('partner'), { replace: true })
    else if (isLoggedIn) navigate(destinationFor('CLIENT'), { replace: true })
  }, [isLoggedIn, portalUser, portalAuthLoading, adminAuth?.isLoggedIn, salesAuth?.isLoggedIn, partnerAuth?.isLoggedIn, from, navigate]) // eslint-disable-line react-hooks/exhaustive-deps

  const set = k => e => {
    let val = e.target.value
    if (k === 'phone') {
      // Allow only digits and limit to maximum 10 digits
      val = val.replace(/\D/g, '').slice(0, 10)
    }
    setForm(f => ({ ...f, [k]: val }))
  }

  /* ── Email / password submit ─────────────────────────────────────────────── */
  async function handleSubmit(e) {
    e.preventDefault()
    setLocalErr('')
    if (setError) setError('')
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    if (tab === 'login') {
      const emailVal = form.email.trim()
      if (!emailVal) return setLocalErr('Please enter your email address')
      if (!emailRegex.test(emailVal)) return setLocalErr('Please enter a valid email address (e.g. name@domain.com)')
      if (!form.password) return setLocalErr('Please enter your password')

      const res = await login(emailVal, form.password)
      if (!res?.success) return setLocalErr(res?.message || 'Invalid credentials')
      openSession(res)
      return
    } else {
      if (!form.name.trim()) return setLocalErr('Please enter your full name')

      const emailVal = form.email.trim()
      const phoneVal = form.phone.trim()

      if (!emailVal) {
        return setLocalErr('Please enter your email address')
      }
      if (!emailRegex.test(emailVal)) {
        return setLocalErr('Please enter a valid email address (e.g. name@domain.com)')
      }

      if (!phoneVal) {
        return setLocalErr('Please enter your 10-digit phone number')
      }
      const cleanDigits = phoneVal.replace(/\D/g, '')
      if (cleanDigits.length !== 10) {
        return setLocalErr('Please enter a valid 10-digit phone number')
      }

      if (!form.password) return setLocalErr('Please enter a password')
      if (form.password.length < 6) return setLocalErr('Password must be at least 6 characters')
      if (!form.confirmPassword) return setLocalErr('Please confirm your password')
      if (form.password !== form.confirmPassword) return setLocalErr('Passwords do not match')
      if (!form.agreedToTerms) return setLocalErr('Please agree to the Terms and Conditions and Privacy Policy')

      const res = await register(form.name.trim(), emailVal, form.password, phoneVal)
      if (!res?.success) return setLocalErr(res?.message || 'Registration failed')
      openSession(res)
    }
  }

  /* ── Forgot password submit ──────────────────────────────────────────────── */
  async function handleForgotPassword(e) {
    e.preventDefault()
    setFpErr('')
    const emailVal = fpEmail.trim()
    if (!emailVal) return setFpErr('Please enter your email address')
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(emailVal)) return setFpErr('Please enter a valid email address (e.g. you@example.com)')
    setFpLoading(true)
    try {
      const res = await fetchApi('/auth/forgot-password', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: emailVal }),
      })
      const data = await res.json()
      if (!data.success) { setFpErr(data.message || 'Something went wrong. Please try again.'); return }
      setFpSent(true)
    } catch {
      setFpErr('Could not send reset email. Check your internet connection.')
    } finally { setFpLoading(false) }
  }

  /* ── Google login ────────────────────────────────────────────────────────── */
  const handleGoogleLogin = useCallback(() => {
    if (!GOOGLE_CLIENT_ID) return setLocalErr('Google login is not configured. Please contact support.')
    setSocialLoading('google')
    setLocalErr('')

    const startOAuth = () => {
      try {
        const tokenClient = window.google.accounts.oauth2.initTokenClient({
          client_id: GOOGLE_CLIENT_ID,
          scope: 'openid email profile',
          callback: async (resp) => {
            if (resp?.error) {
              setSocialLoading('')
              if (resp.error !== 'user_cancelled' && resp.error !== 'access_denied') {
                setLocalErr('Google login was cancelled or failed.')
              }
              return
            }
            if (resp?.access_token) {
              await socialLogin('google', { accessToken: resp.access_token }, setLocalErr, openSessionRef.current)
            }
            setSocialLoading('')
          },
          error_callback: () => setSocialLoading(''),
        })
        tokenClient.requestAccessToken({ prompt: 'select_account' })
      } catch { setSocialLoading('') }
    }

    if (window.google?.accounts?.oauth2) { startOAuth(); return }
    const id = 'gis-script'
    if (!document.getElementById(id)) {
      const s = document.createElement('script')
      s.id = id; s.src = 'https://accounts.google.com/gsi/client'; s.async = true; s.defer = true
      s.onload = startOAuth
      s.onerror = () => { setLocalErr('Could not load Google sign-in. Check your connection.'); setSocialLoading('') }
      document.head.appendChild(s)
    }
  }, [])

  /* ── Microsoft login ─────────────────────────────────────────────────────── */
  const handleMicrosoftLogin = useCallback(async () => {
    if (!MICROSOFT_CLIENT_ID) return setLocalErr('Microsoft login is not configured yet. Please use Google or Email sign-in.')
    setSocialLoading('microsoft')
    setLocalErr('')

    const doLogin = async () => {
      try {
        const msalInstance = new window.msal.PublicClientApplication({
          auth: { clientId: MICROSOFT_CLIENT_ID, authority: 'https://login.microsoftonline.com/common', redirectUri: window.location.origin },
          cache: { cacheLocation: 'sessionStorage' },
        })
        if (typeof msalInstance.initialize === 'function') await msalInstance.initialize()
        const result = await msalInstance.loginPopup({ scopes: ['openid', 'profile', 'email', 'User.Read'], prompt: 'select_account' })
        await socialLogin('microsoft', result.idToken, setLocalErr, openSessionRef.current)
      } catch (err) {
        if (err?.errorCode !== 'user_cancelled') setLocalErr(err?.message || 'Microsoft login failed. Please try again.')
      } finally { setSocialLoading('') }
    }

    if (window.msal?.PublicClientApplication) { await doLogin(); return }
    const id = 'msal-script'
    if (!document.getElementById(id)) {
      const s = document.createElement('script')
      s.id = id; s.src = 'https://alcdn.msauth.net/browser/2.38.3/js/msal-browser.min.js'; s.async = true; s.defer = true
      s.onload = doLogin
      s.onerror = () => { setLocalErr('Could not load Microsoft sign-in.'); setSocialLoading('') }
      document.head.appendChild(s)
    }
  }, [])

  const err = localErr || error

  /* ─── FORGOT PASSWORD VIEW ────────────────────────────────────────────────── */
  if (view === 'forgot') {
    return (
      <div className="ul-wrap">
        <style>{S}</style>
        <div className="ul-ambient-orb-1" aria-hidden="true" />
        <div className="ul-ambient-orb-2" aria-hidden="true" />
        <div className="ul-card">
          <div style={{ textAlign: 'center', marginBottom: 24 }}>
            <Link
              to="/"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                textDecoration: 'none',
                padding: '8px 22px',
                borderRadius: 999,
                background: 'linear-gradient(135deg, rgba(250, 252, 255, 0.94) 0%, rgba(235, 241, 248, 0.88) 100%)',
                backdropFilter: 'blur(12px)',
                WebkitBackdropFilter: 'blur(12px)',
                border: '1px solid rgba(255, 255, 255, 0.35)',
                boxShadow: '0 4px 20px rgba(0, 0, 0, 0.35), 0 0 16px rgba(56, 189, 248, 0.15), inset 0 1px 1px rgba(255, 255, 255, 0.9)',
                transition: 'all 0.22s cubic-bezier(0.16, 1, 0.3, 1)',
              }}
            >
              <img src={logoImg} alt="LauncherDesk" style={{ height: 36, width: 'auto', display: 'block', objectFit: 'contain' }} />
            </Link>
          </div>

          <button className="ul-fp-back" onClick={() => { setView('main'); setFpSent(false); setFpErr('') }}>
            <svg viewBox="0 0 24 24" width={14} height={14} fill="none" stroke="currentColor" strokeWidth={2.5}><path d="M19 12H5M12 5l-7 7 7 7" /></svg>
            Back to login
          </button>

          <h1 style={{ fontSize: 22, fontWeight: 900, color: '#FFFFFF', marginBottom: 6 }}>Forgot your password?</h1>
          <p style={{ fontSize: 13.5, color: '#94A3B8', marginBottom: 24, lineHeight: 1.6 }}>
            Enter your email address and we'll send you a link to reset your password. The link expires in 15 minutes.
          </p>

          {fpErr && (
            <div className="ul-err">
              <svg viewBox="0 0 24 24" width={16} height={16} fill="none" stroke="currentColor" strokeWidth={2} style={{ flexShrink: 0 }}><circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" /></svg>
              <span>{fpErr}</span>
            </div>
          )}

          {fpSent ? (
            <div className="ul-fp-ok">
              <svg viewBox="0 0 24 24" width={20} height={20} fill="none" stroke="currentColor" strokeWidth={2} style={{ flexShrink: 0, marginTop: 2 }}><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" /></svg>
              <div>
                <strong>Reset link sent!</strong><br />
                Check your inbox at <strong>{fpEmail}</strong>. The link expires in 15 minutes.<br />
                <span style={{ fontSize: 12, color: '#6B7280', marginTop: 4, display: 'block' }}>
                  Didn't receive it? Check your spam folder or{' '}
                  <button onClick={() => { setFpSent(false); setFpErr('') }} style={{ background: 'none', border: 'none', color: '#1D6FE0', cursor: 'pointer', fontWeight: 600, padding: 0, fontSize: 12 }}>try again</button>.
                </span>
              </div>
            </div>
          ) : (
            <form onSubmit={handleForgotPassword} noValidate>
              <div className="ul-field">
                <label htmlFor="fp-email">Email Address</label>
                <input id="fp-email" type="email" value={fpEmail} onChange={e => setFpEmail(e.target.value)}
                  placeholder="you@example.com" required autoFocus autoComplete="email" />
              </div>
              <button type="submit" disabled={fpLoading} className="ul-submit">
                {fpLoading ? <><Spinner /><span>Sending…</span></> : <span>Send Reset Link →</span>}
              </button>
            </form>
          )}
        </div>
      </div>
    )
  }

  /* ─── MAIN LOGIN / REGISTER VIEW ─────────────────────────────────────────── */
  return (
    <div className="ul-wrap">
      <style>{S}</style>
      <div className="ul-ambient-orb-1" aria-hidden="true" />
      <div className="ul-ambient-orb-2" aria-hidden="true" />

      <div className="ul-card">
        <div style={{ textAlign: 'center', marginBottom: 24 }}>
          <Link
            to="/"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              textDecoration: 'none',
              padding: '8px 22px',
              borderRadius: 999,
              background: 'linear-gradient(135deg, rgba(250, 252, 255, 0.94) 0%, rgba(235, 241, 248, 0.88) 100%)',
              backdropFilter: 'blur(12px)',
              WebkitBackdropFilter: 'blur(12px)',
              border: '1px solid rgba(255, 255, 255, 0.35)',
              boxShadow: '0 4px 20px rgba(0, 0, 0, 0.35), 0 0 16px rgba(56, 189, 248, 0.15), inset 0 1px 1px rgba(255, 255, 255, 0.9)',
              transition: 'all 0.22s cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            <img src={logoImg} alt="LauncherDesk — home" style={{ height: 36, width: 'auto', display: 'block', objectFit: 'contain' }} />
          </Link>
        </div>

        <h1 style={{ textAlign: 'center', fontSize: 22, fontWeight: 900, color: '#FFFFFF', marginBottom: 6, letterSpacing: '-.02em' }}>
          {tab === 'login' ? 'Welcome back' : 'Create your account'}
        </h1>
        <p style={{ textAlign: 'center', fontSize: 13.5, color: '#94A3B8', marginBottom: 22 }}>
          {tab === 'login' ? 'Sign in to access your services, orders & dashboard' : 'Sign up to get started with LauncherDesk'}
        </p>

        <div className="ul-tabs" role="tablist" aria-label="Login or sign up">
          <button role="tab" aria-selected={tab === 'login'} className={`ul-tab${tab === 'login' ? ' active' : ''}`} onClick={() => { setTab('login'); setLocalErr('') }}>Log In</button>
          <button role="tab" aria-selected={tab === 'register'} className={`ul-tab${tab === 'register' ? ' active' : ''}`} onClick={() => { setTab('register'); setLocalErr('') }}>Sign Up</button>
        </div>

        {err && (
          <div className="ul-err" role="alert" aria-live="polite">
            <svg viewBox="0 0 24 24" width={16} height={16} fill="none" stroke="currentColor" strokeWidth={2} style={{ flexShrink: 0 }}><circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" /></svg>
            <span>{err}</span>
          </div>
        )}

        {/* ── SIGN UP TAB ─────────────────────────────────────────────────── */}
        {tab === 'register' ? (
          <form onSubmit={handleSubmit} noValidate>
            <div className="ul-field">
              <label htmlFor="reg-name">Full Name *</label>
              <input id="reg-name" type="text" value={form.name} onChange={set('name')} placeholder="Your full name" required aria-required="true" autoComplete="name" />
            </div>
            <div className="ul-field">
              <label htmlFor="reg-email">Email Address *</label>
              <input id="reg-email" type="email" value={form.email} onChange={set('email')} placeholder="you@example.com" required aria-required="true" autoComplete="email" />
            </div>
            <div className="ul-field">
              <label htmlFor="reg-phone">Phone Number *</label>
              <input id="reg-phone" type="tel" inputMode="numeric" pattern="[0-9]{10}" maxLength={10} value={form.phone} onChange={set('phone')} placeholder="Enter 10-digit mobile number" required aria-required="true" autoComplete="tel" />
            </div>
            <div className="ul-field">
              <label htmlFor="reg-password">Password *</label>
              <div className="ul-pw-wrap">
                <input id="reg-password" type={showPw ? 'text' : 'password'} value={form.password} onChange={set('password')} placeholder="Min. 6 characters" required aria-required="true" autoComplete="new-password" />
                <button type="button" className="ul-pw-toggle" onClick={() => setShowPw(p => !p)} aria-label={showPw ? 'Hide password' : 'Show password'} tabIndex="-1"><EyeIcon open={showPw} /></button>
              </div>
            </div>
            <div className="ul-field">
              <label htmlFor="reg-confirm-password">Confirm Password *</label>
              <div className="ul-pw-wrap">
                <input id="reg-confirm-password" type={showConf ? 'text' : 'password'} value={form.confirmPassword} onChange={set('confirmPassword')} placeholder="Re-enter your password" required aria-required="true" autoComplete="new-password" />
                <button type="button" className="ul-pw-toggle" onClick={() => setShowConf(p => !p)} aria-label={showConf ? 'Hide password' : 'Show password'} tabIndex="-1"><EyeIcon open={showConf} /></button>
              </div>
            </div>
            <div className="ul-agree-row">
              <input type="checkbox" id="reg-agree" checked={form.agreedToTerms} onChange={e => setForm(f => ({ ...f, agreedToTerms: e.target.checked }))} />
              <label htmlFor="reg-agree">
                I agree to the <Link to="/legal/terms" target="_blank" rel="noopener noreferrer">Terms and Conditions</Link> and <Link to="/legal/privacy" target="_blank" rel="noopener noreferrer">Privacy Policy</Link>
              </label>
            </div>
            <button type="submit" disabled={loading} className="ul-submit" aria-busy={loading}>
              {loading ? <><Spinner /><span>Please wait…</span></> : <span>Create Account →</span>}
            </button>
            <div className="ul-or-divider" aria-hidden="true"><span>or</span></div>
            <p className="ul-partner-row">Want to become a partner? <Link to="/partner-register" className="ul-partner-link">Apply as Partner →</Link></p>
            <p className="ul-back-row"><Link to="/" className="ul-back-link">← Back to home</Link></p>
          </form>
        ) : (
          /* ── LOG IN TAB ───────────────────────────────────────────────── */
          <>
            <form onSubmit={handleSubmit} noValidate>
              <div className="ul-field">
                <label htmlFor="ul-email">Email Address *</label>
                <input id="ul-email" type="email" value={form.email} onChange={set('email')} placeholder="you@company.com" required aria-required="true" autoComplete="email" />
              </div>
              <div className="ul-field">
                <label htmlFor="ul-password">Password *</label>
                <div className="ul-pw-wrap">
                  <input id="ul-password" type={showPw ? 'text' : 'password'} value={form.password} onChange={set('password')} placeholder="Enter your password" required aria-required="true" autoComplete="current-password" />
                  <button type="button" className="ul-pw-toggle" onClick={() => setShowPw(p => !p)} aria-label={showPw ? 'Hide password' : 'Show password'} tabIndex="-1">
                    <EyeIcon open={showPw} />
                  </button>
                </div>
              </div>

              {/* ── Forgot password link ── */}
              <div className="ul-forgot">
                <a href="#forgot" onClick={e => { e.preventDefault(); setView('forgot'); setFpEmail(form.email); setLocalErr(''); if (setError) setError('') }}>
                  Forgot password?
                </a>
              </div>

              <button type="submit" disabled={loading || !!socialLoading} className="ul-submit" aria-busy={loading}>
                {loading
                  ? <><Spinner /><span>Please wait…</span></>
                  : <><span>Log In</span><svg viewBox="0 0 24 24" width={16} height={16} fill="none" stroke="currentColor" strokeWidth={2.5}><path d="M5 12h14M12 5l7 7-7 7" /></svg></>
                }
              </button>
            </form>

            <div className="ul-divider" aria-hidden="true"><span>OR CONTINUE WITH</span></div>

            <div className="ul-social-section">
              <div className="ul-social-row" aria-label="Social sign-in options">
                <div id="google-btn-container" style={{ display: 'none' }} />

                <button type="button" className="ul-social-icon-btn" onClick={handleGoogleLogin} disabled={!!socialLoading} aria-label="Continue with Google" title="Continue with Google">
                  {socialLoading === 'google'
                    ? <span style={{ width: 18, height: 18, border: '2px solid #E2E8F0', borderTopColor: '#4285F4', borderRadius: '50%', display: 'inline-block', animation: 'spin .7s linear infinite' }} />
                    : <><svg viewBox="0 0 24 24" width={18} height={18} aria-hidden="true">
                      <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17z" />
                      <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.25v3.15C3.26 21.36 7.34 24 12 24z" />
                      <path fill="#FBBC05" d="M5.28 14.27c-.25-.72-.38-1.49-.38-2.27s.13-1.55.38-2.27V6.58H1.25C.45 8.18 0 9.99 0 12s.45 3.82 1.25 5.42l4.03-3.15z" />
                      <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.34 0 3.26 2.64 1.25 6.58l4.03 3.15c.95-2.83 3.6-4.98 6.72-4.98z" />
                    </svg><span>Google</span></>
                  }
                </button>
              </div>
            </div>

            {/* ── DEMO ACCOUNTS (LOCAL / DEV TESTING ONLY — never rendered in production builds) ── */}
            {import.meta.env.DEV && (
              <div className="ul-demo-container">
                <div className="ul-demo-head">
                  <span className="ul-demo-title">
                    <svg viewBox="0 0 24 24" width={15} height={15} fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                    </svg>
                    Demo Accounts
                  </span>
                  <span className="ul-demo-badge">1-Click Sign In</span>
                </div>
                <p className="ul-demo-sub">Click any demo account below to test that role locally:</p>
                <div className="ul-demo-grid">
                  {DEMO_ACCOUNTS.map(demo => (
                    <button
                      key={demo.email}
                      type="button"
                      className="ul-demo-btn"
                      disabled={loading || demoLoading === demo.role}
                      onClick={() => handleDemoLogin(demo)}
                      title={`Sign in as ${demo.label} (${demo.email})`}
                    >
                      <div className="ul-demo-btn-left">
                        <span className="ul-demo-role-tag" style={{ color: demo.tagColor, background: demo.tagBg, border: `1px solid ${demo.tagColor}35` }}>
                          {demo.workspace}
                        </span>
                        <div style={{ minWidth: 0, textAlign: 'left' }}>
                          <span className="ul-demo-btn-name">{demo.label}</span>
                          <span className="ul-demo-btn-email">{demo.email}</span>
                        </div>
                      </div>
                      <span className="ul-demo-btn-action">
                        {demoLoading === demo.role ? <Spinner color="#38BDF8" /> : <><span>Login</span><span aria-hidden="true">→</span></>}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            <p style={{ textAlign: 'center', fontSize: 13, color: '#64748B', marginTop: 22 }}>
              <Link to="/" style={{ color: '#64748B', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 5, transition: 'color .15s' }}
                onMouseEnter={e => e.currentTarget.style.color = '#1D6FE0'}
                onMouseLeave={e => e.currentTarget.style.color = '#64748B'}>
                ← Back to LauncherDesk
              </Link>
            </p>
          </>
        )}
      </div>
    </div>
  )
}