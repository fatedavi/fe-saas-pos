import { Link, Outlet } from 'react-router-dom'
import Brand from '@/components/ui/Brand'
import Button from '@/components/ui/Button'
import { paths } from '@/routes/paths'

export default function PublicLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-surface">
      <header className="sticky top-0 z-30 border-b border-outline-variant/30 bg-surface/90 backdrop-blur">
        <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-4 px-4 md:px-6">
          <Link to={paths.home} aria-label="Beranda">
            <Brand />
          </Link>

          <nav className="hidden items-center gap-6 md:flex">
            <a href="/#modul" className="text-label-md text-on-surface-variant hover:text-on-surface">Modul</a>
            <a href="/#harga" className="text-label-md text-on-surface-variant hover:text-on-surface">Harga</a>
            <a href="/#alur" className="text-label-md text-on-surface-variant hover:text-on-surface">Cara Kerja</a>
          </nav>

          <div className="flex items-center gap-2">
            <Button as={Link} to={paths.login} variant="ghost" size="sm">
              Masuk
            </Button>
            <Button as={Link} to={paths.register} size="sm" className="hidden sm:inline-flex">
              Coba Gratis
            </Button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="border-t border-outline-variant/30 bg-surface-container-low">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-3 px-4 py-8 md:flex-row md:items-center md:justify-between md:px-6">
          <Brand subtitle="Platform SaaS Restoran" />
          <p className="text-body-sm text-on-surface-variant">
            © {new Date().getFullYear()} SantaiPOS. Frontend scaffold.
          </p>
        </div>
      </footer>
    </div>
  )
}
