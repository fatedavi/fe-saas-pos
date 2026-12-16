import { Link } from 'react-router-dom'
import Button from '@/components/ui/Button'
import Icon from '@/components/ui/Icon'
import { useAuth } from '@/features/auth/context/AuthContext'
import { ROLE_HOME } from '@/config/roles'
import { paths } from '@/routes/paths'

function ErrorState({ code, title, description, icon }) {
  const { isAuthenticated, user } = useAuth()
  const home = isAuthenticated ? ROLE_HOME[user?.role] || paths.home : paths.home

  return (
    <div className="flex min-h-screen items-center justify-center bg-[radial-gradient(circle_at_top,_#ffddb5_0%,_#f8f9ff_45%,_#eff3ff_100%)] px-4 py-10">
      <div className="w-full max-w-md rounded-[2rem] bg-surface-container-lowest p-8 text-center shadow-strong ring-1 ring-outline-variant/30">
        <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-3xl bg-primary-container/30 text-primary">
          <Icon name={icon} className="text-[32px]" />
        </span>
        <p className="mt-5 text-display-md text-[36px] font-extrabold text-primary">{code}</p>
        <h1 className="mt-1 text-headline-lg">{title}</h1>
        <p className="mt-2 text-body-sm text-on-surface-variant">{description}</p>
        <div className="mt-6 flex flex-col gap-2 sm:flex-row sm:justify-center">
          <Button as={Link} to={home} icon="home">
            Ke halaman utama
          </Button>
          <Button as={Link} to={paths.login} variant="outline" icon="login">
            Masuk
          </Button>
        </div>
      </div>
    </div>
  )
}

export function ForbiddenPage() {
  return (
    <ErrorState
      code="403"
      title="Akses terbatas"
      description="Peran akun kamu tidak memiliki izin untuk membuka halaman ini."
      icon="lock"
    />
  )
}

export function NotFoundPage() {
  return (
    <ErrorState
      code="404"
      title="Halaman tidak ditemukan"
      description="Alamat yang kamu buka tidak tersedia atau sudah dipindahkan."
      icon="explore_off"
    />
  )
}
