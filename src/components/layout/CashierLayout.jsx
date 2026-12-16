import { Link, Outlet } from 'react-router-dom'
import Badge from '@/components/ui/Badge'
import Icon from '@/components/ui/Icon'
import { useAuth } from '@/features/auth/context/AuthContext'
import { ROLE_HOME, ROLE_LABELS } from '@/config/roles'
import { paths } from '@/routes/paths'

export default function CashierLayout() {
  const { user, logout } = useAuth()
  const home = ROLE_HOME[user?.role] || paths.home

  return (
    <div className="flex min-h-screen flex-col bg-inverse-surface text-inverse-on-surface">
      <header className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-4 py-3 md:px-6">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-primary-container text-on-primary-container">
            <Icon name="point_of_sale" className="text-[22px]" />
          </span>
          <div>
            <p className="text-headline-sm leading-tight">Kasir / POS</p>
            <p className="text-label-sm text-surface-container-highest">{user?.merchant?.name || 'Merchant'}</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Badge tone="secondary" dot>
            {ROLE_LABELS[user?.role] || 'Kasir'}
          </Badge>
          <Link
            to={home}
            className="inline-flex h-9 items-center gap-1.5 rounded-full bg-white/10 px-3 text-label-sm text-inverse-on-surface transition-colors hover:bg-white/20"
          >
            <Icon name="arrow_back" className="text-[17px]" />
            Dashboard
          </Link>
          <button
            type="button"
            onClick={logout}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-inverse-on-surface transition-colors hover:bg-error hover:text-on-error"
            aria-label="Keluar"
          >
            <Icon name="logout" className="text-[19px]" />
          </button>
        </div>
      </header>

      <main className="flex-1 p-4 md:p-6">
        <Outlet />
      </main>
    </div>
  )
}
