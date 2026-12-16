import { paths } from '@/routes/paths'

export const ROLES = {
  PLATFORM_ADMIN: 'platform_admin',
  OWNER: 'owner',
  MANAGER: 'manager',
  CASHIER: 'cashier',
  WAREHOUSE: 'warehouse',
}

export const ROLE_LABELS = {
  [ROLES.PLATFORM_ADMIN]: 'Admin Platform',
  [ROLES.OWNER]: 'Pemilik',
  [ROLES.MANAGER]: 'Manajer',
  [ROLES.CASHIER]: 'Kasir',
  [ROLES.WAREHOUSE]: 'Staff Gudang',
}

export const ROLE_HOME = {
  [ROLES.PLATFORM_ADMIN]: paths.platform.root,
  [ROLES.OWNER]: paths.app.orders,
  [ROLES.MANAGER]: paths.app.orders,
  [ROLES.CASHIER]: paths.cashier,
  [ROLES.WAREHOUSE]: paths.app.inventoryItems,
}

export const TENANT_ROLES = [ROLES.OWNER, ROLES.MANAGER, ROLES.WAREHOUSE]
export const CASHIER_ROLES = [ROLES.OWNER, ROLES.MANAGER, ROLES.CASHIER]
