import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import Icon from '@/components/ui/Icon'
import { DEMO_ACCOUNTS, useAuth } from '@/features/auth/context/AuthContext'
import { ROLE_HOME } from '@/config/roles'
import { paths } from '@/routes/paths'

const DEFAULT_EMAIL = DEMO_ACCOUNTS[0]?.email || 'admin@santaipos.id'

export default function LoginPage() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [email, setEmail] = useState(DEFAULT_EMAIL)
  const [password, setPassword] = useState('demo123')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const redirect = new URLSearchParams(location.search).get('redirect')

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')
    setLoading(true)
    try {
      const session = await login({ email, password })
      const home = ROLE_HOME[session.user.role] || paths.home
      navigate(redirect || home, { replace: true })
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex w-full flex-col items-center justify-center">
      <div className="relative w-full max-w-[420px] rounded-xl bg-surface-container-lowest p-margin-desktop shadow-strong">
        <div className="flex flex-col items-center text-center">
          <div className="relative mb-space-lg flex h-20 w-20 items-center justify-center overflow-hidden rounded-xl bg-surface-container p-space-xs shadow-sm">
            <span className="flex h-full w-full items-center justify-center rounded-lg bg-primary-container/20 text-primary">
              <Icon name="local_cafe" className="text-[40px]" />
            </span>
          </div>

          <div className="mb-1 inline-flex items-center gap-1.5 rounded-full bg-secondary-container/40 px-2.5 py-0.5 text-secondary">
            <Icon name="coffee" className="text-[12px]" filled />
            <span className="text-label-sm uppercase tracking-wider">SantaiPOS Cafe &amp; Resto</span>
          </div>

          <h1 className="text-headline-md text-on-surface">Masuk Panel Admin</h1>
          <p className="mt-1 text-body-sm text-on-surface-variant">Kopi Ruang Tenang • Sistem Operasional</p>
        </div>

        <form className="mt-space-xl flex flex-col gap-space-lg" onSubmit={handleSubmit}>
          <div className="flex flex-col gap-1.5">
            <label className="field-label" htmlFor="admin-email">
              <Icon name="mail" className="text-[13px] text-on-surface-variant" />
              Email
            </label>
            <input
              id="admin-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={DEFAULT_EMAIL}
              className="field-input"
              autoComplete="email"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="field-label" htmlFor="admin-password">
              <Icon name="lock" className="text-[13px] text-on-surface-variant" />
              Password
            </label>
            <input
              id="admin-password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••••••"
              className="field-input"
              autoComplete="current-password"
            />
          </div>

          {error && (
            <div className="flex items-start gap-2 rounded-lg bg-error-container px-3 py-2.5 text-on-error-container">
              <Icon name="error" className="mt-0.5 text-[16px]" />
              <span className="text-body-sm">{error}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="mt-space-sm flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-primary-container px-space-md text-title-md text-on-primary-fixed shadow-md transition-all duration-200 hover:brightness-95 active:scale-[0.99] disabled:opacity-60"
          >
            <span>{loading ? 'Memproses...' : 'Masuk'}</span>
            {!loading && <Icon name="arrow_forward" className="text-[18px]" />}
          </button>
        </form>

        <p className="mt-space-md text-center text-body-sm text-on-surface-variant">
          Demo: <span className="font-semibold text-on-surface">{DEFAULT_EMAIL}</span> / <span className="font-semibold text-on-surface">demo123</span>
        </p>
      </div>
    </div>
  )
}
