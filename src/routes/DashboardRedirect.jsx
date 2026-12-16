import { Navigate } from 'react-router-dom';
import { usePortalAuth } from '../context/PortalAuthContext';
import { useUserAuth } from '../context/UserAuthContext';
import { useAdminAuth } from '../context/AdminAuthContext';
import { useSalesAuth } from '../context/SalesAuthContext';
import { usePartnerAuth } from '../context/PartnerAuthContext';
import { normalizeRole } from './guards';

/**
 * Universal /dashboard resolver: takes any authenticated user directly to their
 * role's dedicated workspace without manual navigation or guesswork:
 *   • Portal Super Admin → /super-admin/dashboard
 *   • Portal Admin       → /admin/dashboard
 *   • Portal Client      → /client/dashboard
 *   • Internal Admin     → /internal-admin/dashboard
 *   • Sales Rep          → /sales/dashboard
 *   • Partner            → /partner/dashboard
 *   • Customer/User      → /user/dashboard
 *   • Unauthenticated    → /user/login
 */
export default function DashboardRedirect() {
  const { user: portalUser, isLoading: portalLoading } = usePortalAuth();
  const { isLoggedIn: isUserLoggedIn, user: normalUser } = useUserAuth();
  const adminAuth = useAdminAuth();
  const salesAuth = useSalesAuth();
  const partnerAuth = usePartnerAuth();

  if (portalLoading) return null;

  const candidateRole = normalizeRole(portalUser?.role || adminAuth?.user?.role || normalUser?.role);

  if (candidateRole === 'SUPER_ADMIN') return <Navigate to="/super-admin/dashboard" replace />;
  if (candidateRole === 'ADMIN') return <Navigate to="/admin/dashboard" replace />;
  if (candidateRole === 'CLIENT') return <Navigate to="/client/dashboard" replace />;

  if (adminAuth?.isLoggedIn) {
    if (adminAuth.user?.role === 'super_admin' || ['moqsood.ahmed@gmail.com', 'moqsood@launcherdesk.com'].includes((adminAuth.user?.email || '').toLowerCase())) {
      return <Navigate to="/super-admin/dashboard" replace />;
    }
    return <Navigate to="/admin/dashboard" replace />;
  }
  if (salesAuth?.isLoggedIn) return <Navigate to="/sales/dashboard" replace />;
  if (partnerAuth?.isLoggedIn) return <Navigate to="/partner/dashboard" replace />;
  if (isUserLoggedIn) return <Navigate to="/client/dashboard" replace />;

  return <Navigate to="/user/login" replace />;
}
