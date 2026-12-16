import { paths } from '@/routes/paths'

export const platformNav = [
  { label: 'Dashboard', icon: 'dashboard', to: paths.platform.dashboard, end: true },
  { label: 'Merchant', icon: 'storefront', to: paths.platform.merchants },
  { label: 'Subscribe', icon: 'card_membership', to: paths.platform.subscribe },
  { label: 'Audit Log', icon: 'history_edu', to: paths.platform.audit },
  { label: 'Pengaturan', icon: 'settings', to: paths.platform.settings },
]

export const appNav = [
  { label: 'Pesanan', icon: 'receipt_long', to: paths.app.orders },
  { label: 'Produk', icon: 'restaurant_menu', to: paths.app.products },
  {
    label: 'Inventory',
    icon: 'inventory_2',
    children: [
      { label: 'Item', to: paths.app.inventoryItems },
      { label: 'Stock Movement', to: paths.app.inventoryMovements },
    ],
  },
  {
    label: 'Tampilan',
    icon: 'palette',
    children: [
      { label: 'Theme', to: paths.app.theme },
      { label: 'Asset', to: paths.app.asset },
    ],
  },
  { label: 'Loyalty', icon: 'loyalty', to: paths.app.loyalty },
  { label: 'Pengguna dan Role', icon: 'manage_accounts', to: paths.app.usersRoles },
  { label: 'Report', icon: 'bar_chart', to: paths.app.report },
]
