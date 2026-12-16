import { Navigate, createBrowserRouter } from 'react-router-dom'
import AuthLayout from '@/components/layout/AuthLayout'
import CashierLayout from '@/components/layout/CashierLayout'
import CustomerLayout from '@/components/layout/CustomerLayout'
import PublicLayout from '@/components/layout/PublicLayout'
import SidebarLayout from '@/components/layout/SidebarLayout'
import { platformNav, appNav } from '@/config/navigation'
import { CASHIER_ROLES, ROLES, TENANT_ROLES } from '@/config/roles'
import { AuditLogPage } from '@/features/admin/pages'
import DashboardPage from '@/features/admin/DashboardPage'
import MerchantsPage from '@/features/admin/MerchantsPage'
import OrdersPage from '@/features/admin/OrdersPage'
import ProductsPage from '@/features/admin/ProductsPage'
import ProductFormPage from '@/features/admin/ProductFormPage'
import ForgotPasswordPage from '@/features/auth/pages/ForgotPasswordPage'
import LoginPage from '@/features/auth/pages/LoginPage'
import ResetPasswordPage from '@/features/auth/pages/ResetPasswordPage'
import PosPage from '@/features/cashier/PosPage'
import { CartPage, MenuPage, OrderStatusPage, TapPage } from '@/features/customer/pages'
import { ForbiddenPage, NotFoundPage } from '@/features/errors/pages'
import PlatformLandingPage from '@/features/public/pages/PlatformLandingPage'
import RegisterPage from '@/features/public/pages/RegisterPage'
import MenuThemePreviewPage from '@/features/appearance/pages/MenuThemePreviewPage'
import ThemeSettingPage from '@/features/appearance/pages/ThemeSettingPage'
import { APPEARANCE_COMBINATIONS } from '@/features/appearance/themes/catalog'
import { GuestOnly, RequireAuth, RequireRole } from '@/routes/guards'

function Wip({ title }) {
  return (
    <div className="rounded-xl bg-surface-container-lowest p-space-xl shadow-soft">
      <p className="text-label-sm uppercase tracking-wider text-primary">Modul</p>
      <h1 className="mt-1 text-headline-lg text-on-surface">{title}</h1>
      <p className="mt-2 text-body-md text-on-surface-variant">Halaman ini belum memiliki desain Stitch. Shell dan navigasi sudah disamakan.</p>
    </div>
  )
}

const PlatformLayout = () => <SidebarLayout nav={platformNav} areaLabel="Admin Platform" brandSubtitle="Panel Platform" showOutlet={false} />
const AppLayout = () => <SidebarLayout nav={appNav} areaLabel="Backoffice Merchant" brandSubtitle="Backoffice Portal" />

const previewThemeRoutes = APPEARANCE_COMBINATIONS.map((combo) => ({
  path: combo.previewPath,
  element: <MenuThemePreviewPage fixedConfig={{ layout: combo.layout, theme: combo.theme, templateId: combo.id, name: combo.name, filePath: combo.filePath }} />,
}))

export const router = createBrowserRouter([
  {
    element: <PublicLayout />,
    children: [
      { path: '/', element: <PlatformLandingPage /> },
      { path: 'daftar', element: <RegisterPage /> },
    ],
  },
  {
    element: <GuestOnly />,
    children: [
      {
        element: <AuthLayout />,
        children: [
          { path: 'login', element: <LoginPage /> },
          { path: 'lupa-password', element: <ForgotPasswordPage /> },
          { path: 'reset-password', element: <ResetPasswordPage /> },
        ],
      },
    ],
  },
  {
    path: '/m/:slug',
    element: <CustomerLayout />,
    children: [
      { index: true, element: <TapPage /> },
      { path: 'menu', element: <MenuPage /> },
      { path: 'cart', element: <CartPage /> },
      { path: 'pesanan/:orderId', element: <OrderStatusPage /> },
    ],
  },
  { path: '/preview/tampilan', element: <Navigate to="/preview/tampilan/layout-a/warm-amber" replace /> },
  ...previewThemeRoutes,
  { path: '/preview/tampilan/by-file/*', element: <MenuThemePreviewPage /> },
  {
    element: <RequireAuth />,
    children: [
      {
        element: <RequireRole allow={[ROLES.PLATFORM_ADMIN]} />,
        children: [
          {
            path: '/platform',
            element: <PlatformLayout />,
            children: [
              { index: true, element: <DashboardPage /> },
              { path: 'merchants', element: <MerchantsPage /> },
              { path: 'merchants/:merchantId', element: <MerchantsPage /> },
              { path: 'subscribe', element: <Wip title="Subscribe" /> },
              { path: 'audit-log', element: <AuditLogPage /> },
              { path: 'pengaturan', element: <Wip title="Pengaturan Platform" /> },
            ],
          },
        ],
      },
      {
        element: <RequireRole allow={TENANT_ROLES} />,
        children: [
          {
            path: '/app',
            element: <AppLayout />,
            children: [
              { index: true, element: <OrdersPage /> },
              { path: 'pesanan', element: <OrdersPage /> },
              { path: 'produk', element: <ProductsPage /> },
              { path: 'produk/tambah', element: <ProductFormPage mode="create" /> },
              { path: 'produk/:productId/edit', element: <ProductFormPage mode="edit" /> },
              { path: 'inventory/item', element: <Wip title="Inventory / Item" /> },
              { path: 'inventory/stock-movement', element: <Wip title="Inventory / Stock Movement" /> },
              { path: 'tampilan/theme', element: <ThemeSettingPage /> },
              { path: 'tampilan/asset', element: <Wip title="Tampilan / Asset" /> },
              { path: 'loyalty', element: <Wip title="Loyalty" /> },
              { path: 'pengguna-role', element: <Wip title="Pengguna dan Role" /> },
              { path: 'report', element: <Wip title="Report" /> },
            ],
          },
        ],
      },
      {
        element: <RequireRole allow={CASHIER_ROLES} />,
        children: [
          {
            path: '/pos',
            element: <CashierLayout />,
            children: [{ index: true, element: <PosPage /> }],
          },
        ],
      },
    ],
  },
  { path: '/403', element: <ForbiddenPage /> },
  { path: '*', element: <NotFoundPage /> },
])
