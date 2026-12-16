import { Link, NavLink, Outlet, useParams } from 'react-router-dom'
import Icon from '@/components/ui/Icon'
import { paths } from '@/routes/paths'

const navItemClass = ({ isActive }) =>
  `flex flex-col items-center justify-center gap-0.5 rounded-xl py-1.5 text-label-sm ${
    isActive ? 'text-primary' : 'text-on-surface-variant hover:text-on-surface'
  }`

export default function CustomerLayout() {
  const { slug } = useParams()
  const merchantSlug = slug || 'ruang-tenang'

  return (
    <div className="flex min-h-screen justify-center bg-[#e9edf5]">
      <div className="relative flex min-h-screen w-full max-w-[430px] flex-col overflow-hidden bg-surface shadow-[0_0_60px_rgba(18,28,42,0.12)]">
        <header className="sticky top-0 z-30 border-b border-outline-variant/30 bg-surface-container-lowest/95 px-4 py-3 backdrop-blur">
          <div className="flex items-center justify-between gap-3">
            <div className="flex min-w-0 items-center gap-2.5">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-2xl bg-primary-container text-on-primary-container">
                <Icon name="local_cafe" className="text-[20px]" />
              </span>
              <div className="min-w-0">
                <p className="truncate text-headline-sm leading-tight">{merchantSlug.replace(/-/g, ' ')}</p>
                <p className="truncate text-label-sm text-on-surface-variant">Halaman pelanggan</p>
              </div>
            </div>
            <Link to={paths.home} className="flex h-9 w-9 items-center justify-center rounded-full text-outline hover:bg-surface-container" aria-label="Beranda platform">
              <Icon name="home" className="text-[20px]" />
            </Link>
          </div>
        </header>

        <main className="flex-1 px-4 py-5">
          <Outlet />
        </main>

        <nav className="sticky bottom-0 z-30 mt-auto border-t border-outline-variant/30 bg-surface-container-lowest/95 pb-safe backdrop-blur">
          <div className="grid grid-cols-3 px-2 py-2">
            <NavLink to={paths.customer.tap(merchantSlug)} end className={navItemClass}>
              <Icon name="home" className="text-[21px]" />
              <span>Beranda</span>
            </NavLink>
            <NavLink to={paths.customer.menu(merchantSlug)} className={navItemClass}>
              <Icon name="restaurant_menu" className="text-[21px]" />
              <span>Menu</span>
            </NavLink>
            <NavLink to={paths.customer.cart(merchantSlug)} className={navItemClass}>
              <Icon name="shopping_bag" className="text-[21px]" />
              <span>Keranjang</span>
            </NavLink>
          </div>
        </nav>
      </div>
    </div>
  )
}
