/**
 * Backend base URL for the whole app (LauncherDesk + Portal) — one backend, one origin.
 * Same resolution the LauncherDesk contexts already use, so the unified login (which sets the
 * Portal refresh cookie) and every Portal API call reach the same server in dev and production.
 */
export const UNIFIED_PROD_API_BASE = 'https://launcherdesk-backend-production.up.railway.app/api';
const OVERRIDE_KEY = 'ld_api_base_override';
let memoryOverride = null;

const isLocalHost = () =>
  typeof window !== 'undefined' && /^(localhost|127\.0\.0\.1)$/.test(window.location.hostname);

// The standalone portal domain (api.launcherdesk.com) lacks unified /api/auth/* and /api/payments/* routes
// and answers with 404 Route not found. Never route production traffic there even if baked into VITE_API_URL.
const isLegacyStandaloneApi = (url) =>
  /^https?:\/\/api\.launcherdesk\.com(\/api)?\/?$/i.test(String(url || '').trim());

const configuredBase = () => {
  const envUrl = import.meta.env.VITE_API_URL;
  if (envUrl && !isLegacyStandaloneApi(envUrl)) return envUrl.replace(/\/+$/, '');
  return isLocalHost() ? 'http://localhost:5001/api' : UNIFIED_PROD_API_BASE;
};

export function getApiBase() {
  if (!isLocalHost() && typeof window !== 'undefined') {
    if (memoryOverride) return memoryOverride;
    try {
      const override = window.sessionStorage?.getItem(OVERRIDE_KEY);
      if (override && !isLegacyStandaloneApi(override)) {
        memoryOverride = override.replace(/\/+$/, '');
        return memoryOverride;
      }
    } catch { /* ignore storage errors (e.g. strict privacy mode) */ }
  }
  return configuredBase();
}

export function getPortalApiBase() {
  return `${getApiBase()}/portal`;
}

/**
 * If the configured API host returns `404 Route not found`, switch all subsequent API & Portal
 * requests for this session to the unified LauncherDesk backend origin and return true.
 */
export function fallbackToUnifiedBackend() {
  if (isLocalHost()) return false;
  const current = getApiBase();
  if (current === UNIFIED_PROD_API_BASE) return false;
  memoryOverride = UNIFIED_PROD_API_BASE;
  try {
    window.sessionStorage?.setItem(OVERRIDE_KEY, UNIFIED_PROD_API_BASE);
  } catch { /* ignore */ }
  return true;
}

export async function fetchApi(path, init = {}) {
  const res = await fetch(`${getApiBase()}${path}`, init);
  if (res.status === 404 && !isLocalHost()) {
    const clone = res.clone();
    const data = await clone.json().catch(() => null);
    if (data?.code === 'NOT_FOUND' || /route\s+not\s+found|not\s+found/i.test(data?.message || '')) {
      if (fallbackToUnifiedBackend()) {
        return fetch(`${getApiBase()}${path}`, init);
      }
    }
  }
  return res;
}

export const API_BASE = getApiBase();

/** Portal endpoints are mounted on the shared backend under /api/portal. */
export const PORTAL_API_BASE = `${API_BASE}/portal`;
