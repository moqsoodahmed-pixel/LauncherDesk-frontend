import { lazy, Suspense } from 'react'
import { BrowserRouter, Routes, Route, Navigate, Link } from 'react-router-dom'
import { PortalAuthProvider } from './context/PortalAuthContext'
import { PortalRoute as RoleRoute, WorkspaceStyleSync } from './routes/guards'
import { AdminAuthProvider } from './context/AdminAuthContext'
import { UserAuthProvider } from './context/UserAuthContext'
import { SalesAuthProvider } from './context/SalesAuthContext'
import { PartnerAuthProvider } from './context/PartnerAuthContext'
import { ROLES } from './constants/portal/roles'

// Portal — layout
const DashboardLayout = lazy(() => import('./layouts/portal/DashboardLayout'))
// Portal — shared
const UnauthorizedPage = lazy(() => import('./pages/portal/UnauthorizedPage'))
const PortalNotFoundPage = lazy(() => import('./pages/portal/NotFoundPage'))
const PortalResetPasswordPage = lazy(() => import('./pages/portal/auth/ResetPasswordPage'))
const PortalForgotPasswordPage = lazy(() => import('./pages/portal/auth/ForgotPasswordPage'))
// Portal — Super Admin pages
const SuperAdminDashboardPage = lazy(() => import('./pages/portal/super-admin/SuperAdminDashboardPage'))
const AdminsListPage = lazy(() => import('./pages/portal/super-admin/AdminsListPage'))
const AdminDetailPage = lazy(() => import('./pages/portal/super-admin/AdminDetailPage'))
const SaClientsListPage = lazy(() => import('./pages/portal/super-admin/ClientsListPage'))
const SaClientDetailPage = lazy(() => import('./pages/portal/super-admin/ClientDetailPage'))
const ServicesListPage = lazy(() => import('./pages/portal/super-admin/ServicesListPage'))
const SaServiceDetailPage = lazy(() => import('./pages/portal/super-admin/ServiceDetailPage'))
const SaOrdersListPage = lazy(() => import('./pages/portal/super-admin/OrdersListPage'))
const SaOrderCreatePage = lazy(() => import('./pages/portal/super-admin/OrderCreatePage'))
const SaOrderDetailPage = lazy(() => import('./pages/portal/super-admin/OrderDetailPage'))
const PaymentsListPage = lazy(() => import('./pages/portal/super-admin/PaymentsListPage'))
const InvoicePage = lazy(() => import('./pages/portal/super-admin/InvoicePage'))
const SaInvoicesListPage = lazy(() => import('./pages/portal/super-admin/InvoicesListPage'))
const SaInvoiceDetailPage = lazy(() => import('./pages/portal/super-admin/InvoiceDetailPage'))
const SaKycListPage = lazy(() => import('./pages/portal/super-admin/KycListPage'))
const SaNotificationsPage = lazy(() => import('./pages/portal/super-admin/NotificationsPage'))
const AuditLogsPage = lazy(() => import('./pages/portal/super-admin/AuditLogsPage'))
const LoginHistoryPage = lazy(() => import('./pages/portal/super-admin/LoginHistoryPage'))
const ReportsPage = lazy(() => import('./pages/portal/super-admin/ReportsPage'))
const SettingsPage = lazy(() => import('./pages/portal/super-admin/SettingsPage'))
const WorkflowDashboardPage = lazy(() => import('./pages/portal/super-admin/WorkflowDashboardPage'))
const SupportTicketsPage = lazy(() => import('./pages/portal/super-admin/SupportTicketsPage'))
const SearchPage = lazy(() => import('./pages/portal/super-admin/SearchPage'))
const SystemMonitorPage = lazy(() => import('./pages/portal/super-admin/SystemMonitorPage'))
const FinanceDashboardPage = lazy(() => import('./pages/portal/super-admin/FinanceDashboardPage'))
const PaymentDetailPage = lazy(() => import('./pages/portal/super-admin/PaymentDetailPage'))
const CrmIntelligencePage = lazy(() => import('./pages/portal/super-admin/CrmIntelligencePage'))
const RequiresAttentionPage = lazy(() => import('./pages/portal/super-admin/RequiresAttentionPage'))
const AnnouncementsPage = lazy(() => import('./pages/portal/super-admin/AnnouncementsPage'))
const ActivityTimelinePage = lazy(() => import('./pages/portal/super-admin/ActivityTimelinePage'))
const BackupPage = lazy(() => import('./pages/portal/super-admin/BackupPage'))
// Portal — Admin pages
const AdminDashboardPage = lazy(() => import('./pages/portal/admin/AdminDashboardPage'))
const AdClientsListPage = lazy(() => import('./pages/portal/admin/ClientsListPage'))
const AdClientDetailPage = lazy(() => import('./pages/portal/admin/ClientDetailPage'))
const AdOrdersListPage = lazy(() => import('./pages/portal/admin/OrdersListPage'))
const AdOrderDetailPage = lazy(() => import('./pages/portal/admin/OrderDetailPage'))
const AdOrderCreatePage = lazy(() => import('./pages/portal/admin/OrderCreatePage'))
const AdInvoicesListPage = lazy(() => import('./pages/portal/admin/InvoicesPage'))
const AdInvoiceDetailPage = lazy(() => import('./pages/portal/admin/InvoiceDetailPage'))
const AdKycListPage = lazy(() => import('./pages/portal/admin/KycListPage'))
const AdNotificationsPage = lazy(() => import('./pages/portal/admin/NotificationsPage'))
const AdProfilePage = lazy(() => import('./pages/portal/admin/ProfilePage'))
const AdTasksPage = lazy(() => import('./pages/portal/admin/TasksPage'))
const AdSupportPage = lazy(() => import('./pages/portal/admin/SupportPage'))
const AdWorkQueuePage = lazy(() => import('./pages/portal/admin/WorkQueuePage'))
const AdSlaMonitorPage = lazy(() => import('./pages/portal/admin/SlaMonitorPage'))
const AdSearchPage = lazy(() => import('./pages/portal/admin/AdminSearchPage'))
// Portal — Client pages
const ClientDashboardPage = lazy(() => import('./pages/portal/client/ClientDashboardPage'))
const ClProfilePage = lazy(() => import('./pages/portal/client/ProfilePage'))
const ClOrdersListPage = lazy(() => import('./pages/portal/client/OrdersListPage'))
const ClOrderDetailPage = lazy(() => import('./pages/portal/client/OrderDetailPage'))
const ClOrderCreatePage = lazy(() => import('./pages/portal/client/OrderCreatePage'))
const ClServicesListPage = lazy(() => import('./pages/portal/client/ServicesListPage'))
const ClServiceDetailPage = lazy(() => import('./pages/portal/client/ServiceDetailPage'))
const ClDocumentsPage = lazy(() => import('./pages/portal/client/DocumentsPage'))
const ClNotificationsPage = lazy(() => import('./pages/portal/client/NotificationsPage'))
const ClSupportPage = lazy(() => import('./pages/portal/client/SupportPage'))
const ClDownloadsPage = lazy(() => import('./pages/portal/client/DownloadsPage'))
const ClPaymentsPage = lazy(() => import('./pages/portal/client/PaymentsPage'))
const ClSearchPage = lazy(() => import('./pages/portal/client/ClientSearchPage'))
const ClInvoicesPage = lazy(() => import('./pages/portal/client/InvoicesPage'))
const ClInvoiceViewPage = lazy(() => import('./pages/portal/client/InvoiceViewPage'))

// Existing app imports
const PartnerDashboard = lazy(() => import('./pages/partner/PartnerDashboard'))
const UserLoginPage = lazy(() => import('./pages/user/UserLoginPage'))
import DashboardRedirect from './routes/DashboardRedirect'
const ResetPasswordPage = lazy(() => import('./pages/user/ResetPasswordPage'))
const SalesLayout = lazy(() => import('./pages/sales/SalesLayout'))
const SalesDashboard = lazy(() => import('./pages/sales/SalesDashboard'))
const SalesEnquiries = lazy(() => import('./pages/sales/SalesEnquiries'))
const SalesLeads = lazy(() => import('./pages/sales/SalesLeads'))
const SalesContacts = lazy(() => import('./pages/sales/SalesContacts'))
const SalesQuotes = lazy(() => import('./pages/sales/SalesQuotes'))
import Layout from './components/Layout'
import HomePage from './pages/HomePage'
const ServicesIndex = lazy(() => import('./pages/services/ServicesIndex'))
import ServiceDetailPage from './pages/services/ServiceDetailPage'
const DigitalMarketingPage = lazy(() => import('./pages/services/DigitalMarketingPage'))
const SolutionsIndex = lazy(() => import('./pages/solutions/SolutionsIndex'))
const SolutionDetailPage = lazy(() => import('./pages/solutions/SolutionDetailPage'))
const BusinessTypesIndex = lazy(() => import('./pages/business-types/BusinessTypesIndex'))
const BusinessTypeDetailPage = lazy(() => import('./pages/business-types/BusinessTypeDetailPage'))
const AboutPage = lazy(() => import('./pages/company/AboutPage'))
const CareersPage = lazy(() => import('./pages/company/CareersPage'))
const ContactPage = lazy(() => import('./pages/company/ContactPage'))
const WhyPage = lazy(() => import('./pages/company/WhyPage'))
const ResourcesIndex = lazy(() => import('./pages/resources/ResourcesIndex'))
const BlogPage = lazy(() => import('./pages/resources/BlogPage'))
const GuidesPage = lazy(() => import('./pages/resources/GuidesPage'))
const ToolsPage = lazy(() => import('./pages/resources/ToolsPage'))
const FaqPage = lazy(() => import('./pages/resources/FaqPage'))
const PricingPage = lazy(() => import('./pages/pricing/PricingPage'))
const AiPage = lazy(() => import('./pages/ai/AiPage'))
const OfficeRestorePage = lazy(() => import('./pages/office-restore/OfficeRestorePage'))
const IndividualOfficePage = lazy(() => import('./pages/office-restore/IndividualOfficePage'))
const CoworkingOfficePage = lazy(() => import('./pages/office-restore/CoworkingOfficePage'))
const EStampPage = lazy(() => import('./pages/estamp/EStampPage'))
const AgreementsPage = lazy(() => import('./pages/agreements/AgreementsPage'))
const AgreementDetailPage = lazy(() => import('./pages/agreements/AgreementDetailPage'))
const AgreementCheckout = lazy(() => import('./pages/agreements/AgreementCheckout'))
const StampWizard = lazy(() => import('./pages/estamp/wizard/StampWizard'))
const TermsPage = lazy(() => import('./pages/legal/TermsPage'))
const PrivacyPage = lazy(() => import('./pages/legal/PrivacyPage'))
const RefundPage = lazy(() => import('./pages/legal/RefundPage'))
const DisclaimerPage = lazy(() => import('./pages/legal/DisclaimerPage'))
const TransparencyPage = lazy(() => import('./pages/legal/TransparencyPage'))
const VirtualOfficePage = lazy(() => import('./pages/virtual-office/VirtualOfficePage'))
const PartnerRegister = lazy(() => import('./pages/partner/PartnerRegister'))
const SalesQuotationRedirect = lazy(() => import('./pages/SalesQuotationRedirect'))
const MarketIndex = lazy(() => import('./pages/market/MarketIndex'))
const CategoryPage = lazy(() => import('./pages/market/CategoryPage'))
const ProductPage = lazy(() => import('./pages/market/ProductPage'))
// Legacy internal admin (website operations panel)

function NotFound() {
  return (
    <div className="wrap" style={{ padding: '80px 0', textAlign: 'center' }}>
      <h1>Page not found</h1>
      <p className="mut" style={{ marginTop: 12 }}>The page you're looking for doesn't exist.</p>
      <Link to="/" className="btn btn-primary" style={{ marginTop: 28, display: 'inline-flex' }}>Go home</Link>
    </div>
  )
}

export default function App() {
  return (
    <PortalAuthProvider>
      <AdminAuthProvider>
        <UserAuthProvider>
          <SalesAuthProvider>
            <PartnerAuthProvider>
              <BrowserRouter>
                <WorkspaceStyleSync />
                <Suspense fallback={<main role="status" className="route-loading">Opening page…</main>}>
                <Routes>
                  {/* ── Public website ── */}
                  <Route element={<Layout />}>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/services" element={<ServicesIndex />} />
                    <Route path="/services/:slug" element={<ServiceDetailPage />} />
                    <Route path="/digital-marketing" element={<DigitalMarketingPage />} />
                    <Route path="/solutions" element={<SolutionsIndex />} />
                    <Route path="/solutions/:slug" element={<SolutionDetailPage />} />
                    <Route path="/business-types" element={<BusinessTypesIndex />} />
                    <Route path="/business-types/:slug" element={<BusinessTypeDetailPage />} />
                    <Route path="/company/about" element={<AboutPage />} />
                    <Route path="/careers" element={<CareersPage />} />
                    <Route path="/company/careers" element={<Navigate to="/careers" replace />} />
                    <Route path="/company/contact" element={<ContactPage />} />
                    <Route path="/company/why-launcherdesk" element={<WhyPage />} />
                    <Route path="/resources" element={<ResourcesIndex />} />
                    <Route path="/resources/blog" element={<BlogPage />} />
                    <Route path="/resources/guides" element={<GuidesPage />} />
                    <Route path="/resources/tools" element={<ToolsPage />} />
                    <Route path="/resources/faq" element={<FaqPage />} />
                    <Route path="/pricing" element={<PricingPage />} />
                    <Route path="/ai" element={<AiPage />} />
                    <Route path="/office-restore" element={<OfficeRestorePage />} />
                    <Route path="/office-restore/individual" element={<IndividualOfficePage />} />
                    <Route path="/office-restore/coworking" element={<CoworkingOfficePage />} />
                    <Route path="/estamp" element={<EStampPage />} />
                    <Route path="/agreements" element={<AgreementsPage />} />
                    <Route path="/agreements/:slug" element={<AgreementDetailPage />} />
                    <Route path="/agreements/:slug/checkout" element={<AgreementCheckout />} />
                    <Route path="/estamp/:state" element={<StampWizard />} />
                    <Route path="/virtual-office" element={<VirtualOfficePage />} />
                    <Route path="/partner-register" element={<PartnerRegister />} />
                    <Route path="/legal/terms" element={<TermsPage />} />
                    <Route path="/legal/privacy" element={<PrivacyPage />} />
                    <Route path="/legal/refund" element={<RefundPage />} />
                    <Route path="/legal/disclaimer" element={<DisclaimerPage />} />
                    <Route path="/transparency" element={<TransparencyPage />} />
                    <Route path="/disclaimer" element={<Navigate to="/legal/disclaimer" replace />} />
                    <Route path="/market" element={<MarketIndex />} />
                    <Route path="/marketplace" element={<Navigate to="/market" replace />} />
                    <Route path="/market/category" element={<CategoryPage />} />
                    <Route path="/market/product" element={<ProductPage />} />
                    <Route path="/salesQuotation" element={<SalesQuotationRedirect />} />
                    <Route path="*" element={<NotFound />} />
                  </Route>

                  {/* ── THE login (every role). Old per-role login URLs point here. ── */}
                  <Route path="/user/login" element={<UserLoginPage />} />
                  <Route path="/login" element={<Navigate to="/user/login" replace />} />
                  <Route path="/admin/login" element={<Navigate to="/user/login" replace />} />
                  <Route path="/super-admin/login" element={<Navigate to="/user/login" replace />} />
                  <Route path="/partner/login" element={<Navigate to="/user/login" replace />} />
                  <Route path="/user/reset-password" element={<ResetPasswordPage />} />
                  <Route path="/dashboard" element={<DashboardRedirect />} />

                  {/* ── Client dashboard (redirects legacy /user routes straight to Portal Client) ── */}
                  <Route path="/user/dashboard" element={<Navigate to="/client/dashboard" replace />} />
                  <Route path="/user/services" element={<Navigate to="/client/services" replace />} />
                  <Route path="/user/payments" element={<Navigate to="/client/payments" replace />} />
                  <Route path="/user/invoices" element={<Navigate to="/client/invoices" replace />} />
                  <Route path="/user/support" element={<Navigate to="/client/support" replace />} />
                  <Route path="/user/profile" element={<Navigate to="/client/profile" replace />} />
                  <Route path="/user/*" element={<Navigate to="/client/dashboard" replace />} />
                  <Route path="/user" element={<Navigate to="/client/dashboard" replace />} />

                  {/* ── Partner portal ── */}
                  <Route path="/partner/dashboard" element={<PartnerDashboard />} />

                  {/* ── Legacy internal admin panel redirects straight to Portal Admin ── */}
                  <Route path="/internal-admin/*" element={<Navigate to="/admin/dashboard" replace />} />
                  <Route path="/internal-admin" element={<Navigate to="/admin/dashboard" replace />} />

                  {/* ── Sales CRM ── */}
                  <Route path="/sales" element={<SalesLayout />}>
                    <Route index element={<Navigate to="dashboard" replace />} />
                    <Route path="dashboard" element={<SalesDashboard />} />
                    <Route path="enquiries" element={<SalesEnquiries />} />
                    <Route path="leads" element={<SalesLeads />} />
                    <Route path="contacts" element={<SalesContacts />} />
                    <Route path="quotes" element={<SalesQuotes />} />
                  </Route>

                  {/* ── Portal: Super Admin ── */}
                  <Route
                    path="/super-admin"
                    element={<RoleRoute allow={[ROLES.SUPER_ADMIN]}><DashboardLayout /></RoleRoute>}
                  >
                    <Route index element={<Navigate to="dashboard" replace />} />
                    <Route path="dashboard" element={<SuperAdminDashboardPage />} />
                    <Route path="admins" element={<AdminsListPage />} />
                    <Route path="admins/:id" element={<AdminDetailPage />} />
                    <Route path="clients" element={<SaClientsListPage />} />
                    <Route path="clients/:id" element={<SaClientDetailPage />} />
                    <Route path="services" element={<ServicesListPage />} />
                    <Route path="services/:id" element={<SaServiceDetailPage />} />
                    <Route path="orders" element={<SaOrdersListPage />} />
                    <Route path="orders/create" element={<SaOrderCreatePage />} />
                    <Route path="orders/:id" element={<SaOrderDetailPage />} />
                    <Route path="orders/:id/invoice" element={<InvoicePage />} />
                    <Route path="invoices" element={<SaInvoicesListPage />} />
                    <Route path="invoices/:id" element={<SaInvoiceDetailPage />} />
                    <Route path="payments" element={<PaymentsListPage />} />
                    <Route path="payments/:id" element={<PaymentDetailPage />} />
                    <Route path="kyc" element={<SaKycListPage />} />
                    <Route path="notifications" element={<SaNotificationsPage />} />
                    <Route path="audit-logs" element={<AuditLogsPage />} />
                    <Route path="login-history" element={<LoginHistoryPage />} />
                    <Route path="reports" element={<ReportsPage />} />
                    <Route path="settings" element={<SettingsPage />} />
                    <Route path="workflow" element={<WorkflowDashboardPage />} />
                    <Route path="support" element={<SupportTicketsPage />} />
                    <Route path="search" element={<SearchPage />} />
                    <Route path="system" element={<SystemMonitorPage />} />
                    <Route path="finance" element={<FinanceDashboardPage />} />
                    <Route path="crm" element={<CrmIntelligencePage />} />
                    <Route path="attention" element={<RequiresAttentionPage />} />
                    <Route path="announcements" element={<AnnouncementsPage />} />
                    <Route path="activity" element={<ActivityTimelinePage />} />
                    <Route path="backup" element={<BackupPage />} />
                  </Route>

                  {/* ── Portal: Admin ── */}
                  <Route
                    path="/admin"
                    element={<RoleRoute allow={[ROLES.ADMIN, ROLES.SUPER_ADMIN]}><DashboardLayout /></RoleRoute>}
                  >
                    <Route index element={<Navigate to="dashboard" replace />} />
                    <Route path="dashboard" element={<AdminDashboardPage />} />
                    <Route path="clients" element={<AdClientsListPage />} />
                    <Route path="clients/:id" element={<AdClientDetailPage />} />
                    <Route path="orders" element={<AdOrdersListPage />} />
                    <Route path="orders/create" element={<AdOrderCreatePage />} />
                    <Route path="orders/:id" element={<AdOrderDetailPage />} />
                    <Route path="orders/:id/invoice" element={<InvoicePage />} />
                    <Route path="invoices" element={<AdInvoicesListPage />} />
                    <Route path="invoices/:id" element={<AdInvoiceDetailPage />} />
                    <Route path="kyc" element={<AdKycListPage />} />
                    <Route path="tasks" element={<AdTasksPage />} />
                    <Route path="support" element={<AdSupportPage />} />
                    <Route path="queue" element={<AdWorkQueuePage />} />
                    <Route path="sla" element={<AdSlaMonitorPage />} />
                    <Route path="search" element={<AdSearchPage />} />
                    <Route path="notifications" element={<AdNotificationsPage />} />
                    <Route path="profile" element={<AdProfilePage />} />
                  </Route>

                  {/* ── Portal: Client ── */}
                  <Route
                    path="/client"
                    element={<RoleRoute allow={[ROLES.CLIENT]}><DashboardLayout /></RoleRoute>}
                  >
                    <Route index element={<Navigate to="dashboard" replace />} />
                    <Route path="dashboard" element={<ClientDashboardPage />} />
                    <Route path="profile" element={<ClProfilePage />} />
                    <Route path="services" element={<ClServicesListPage />} />
                    <Route path="services/:id" element={<ClServiceDetailPage />} />
                    <Route path="orders" element={<ClOrdersListPage />} />
                    <Route path="orders/create" element={<ClOrderCreatePage />} />
                    <Route path="orders/create/:serviceId" element={<ClOrderCreatePage />} />
                    <Route path="orders/:id" element={<ClOrderDetailPage />} />
                    <Route path="orders/:id/invoice" element={<InvoicePage />} />
                    <Route path="invoices" element={<ClInvoicesPage />} />
                    <Route path="invoices/:id" element={<ClInvoiceViewPage />} />
                    <Route path="documents" element={<ClDocumentsPage />} />
                    <Route path="notifications" element={<ClNotificationsPage />} />
                    <Route path="support" element={<ClSupportPage />} />
                    <Route path="payments" element={<ClPaymentsPage />} />
                    <Route path="search" element={<ClSearchPage />} />
                    <Route path="downloads" element={<ClDownloadsPage />} />
                  </Route>

                  {/* ── Portal legacy redirects (old /portal/* bookmarks) ── */}
                  <Route path="/portal/super-admin/*" element={<Navigate to="/super-admin/dashboard" replace />} />
                  <Route path="/portal/admin/*" element={<Navigate to="/admin/dashboard" replace />} />
                  <Route path="/portal/client/*" element={<Navigate to="/client/dashboard" replace />} />
                  <Route path="/portal/login" element={<Navigate to="/user/login" replace />} />
                  <Route path="/portal/*" element={<Navigate to="/user/login" replace />} />

                  {/* ── Portal standalone pages (original Portal UI) ── */}
                  <Route path="/unauthorized" element={<UnauthorizedPage />} />
                  <Route path="/reset-password" element={<PortalResetPasswordPage />} />   {/* link in Portal reset emails */}
                  <Route path="/forgot-password" element={<PortalForgotPasswordPage />} />
                  {/* Unknown Portal URLs get the Portal's own 404, as in the original app */}
                  <Route path="/super-admin/*" element={<PortalNotFoundPage />} />
                  <Route path="/admin/*" element={<PortalNotFoundPage />} />
                  <Route path="/client/*" element={<PortalNotFoundPage />} />
                </Routes>
                </Suspense>
              </BrowserRouter>
            </PartnerAuthProvider>
          </SalesAuthProvider>
        </UserAuthProvider>
      </AdminAuthProvider>
    </PortalAuthProvider>
  )
}