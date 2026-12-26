import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import Icon from '@/components/ui/Icon'
import { useToast } from '@/components/feedback/ToastProvider'
import { DEMO_ACCOUNTS, useAuth } from '@/features/auth/context/AuthContext'
import { ROLE_HOME } from '@/config/roles'
import { paths } from '@/routes/paths'

const DEFAULT_EMAIL = DEMO_ACCOUNTS[0]?.email || 'admin@santaipos.id'
const HERO_IMAGE = 'https://lh3.googleusercontent.com/aida-public/AB6AXuCg9wRAwTW6CcIN5E9HkuGgOrLqvtpkzRV2hfaXyu03EOUY1c03OhSPcL7bOZCW-zUBkyTCWE345K02dw6H7fxxXBX5Izr7yJE4qSaRtRQOMfRGWEdctrE_w6EvhAxAKAa4cOUYhn85WpDn0wINGNjm407v5t5nEVL-iTKD6Idq9w8d080u0VTrZpbS3E9yEVKYNLEbDqZgeG_Xhl48xlTQZRT5baCWijHqqgDjYd0'

const INPUT_CLASS = 'w-full h-10 px-3 rounded-lg bg-white border border-[#E2DACD] text-[#16202E] font-body-md text-body-md placeholder:text-[#847563] focus:outline-none focus:ring-2 focus:ring-[#F2A93B]/40 focus:border-[#F2A93B] transition-colors'
const LABEL_CLASS = 'block font-label-md text-label-md text-[#16202E] mb-1.5'
const PRIMARY_BTN = 'w-full h-11 rounded-lg bg-[#F2A93B] text-[#16202E] font-title-md text-title-md hover:bg-[#e59b2d] active:bg-[#F2A93B] transition-colors flex items-center justify-center shadow-sm cursor-pointer'

function PasswordField({ id, label, placeholder, value, onChange, show, onToggle, autoComplete = 'current-password', invalid = false }) {
  return (
    <div>
      <label className={LABEL_CLASS} htmlFor={id}>{label}</label>
      <div className="relative">
        <input
          id={id}
          name={id}
          type={show ? 'text' : 'password'}
          required
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          autoComplete={autoComplete}
          aria-invalid={invalid}
          className={`${INPUT_CLASS} pl-3 pr-10 ${invalid ? 'border-[#ba1a1a] focus:ring-[#ba1a1a]/30 focus:border-[#ba1a1a]' : ''}`}
        />
        <button
          type="button"
          aria-label={show ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi'}
          onClick={onToggle}
          className="absolute inset-y-0 right-0 px-3 flex items-center text-[#514535] hover:text-[#16202E] transition-colors cursor-pointer"
        >
          <Icon name={show ? 'visibility_off' : 'visibility'} className="text-[18px]" />
        </button>
      </div>
    </div>
  )
}

export default function LoginPage({ initialMode = 'login' }) {
  const { login } = useAuth()
  const { notify } = useToast()
  const navigate = useNavigate()
  const location = useLocation()
  const [isRegisterMode, setIsRegisterMode] = useState(initialMode === 'register')

  const [email, setEmail] = useState(DEFAULT_EMAIL)
  const [password, setPassword] = useState('demo123')
  const [remember, setRemember] = useState(true)
  const [showLoginPassword, setShowLoginPassword] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const [register, setRegister] = useState({ name: '', outlet: '', email: '', password: '', confirmPassword: '' })
  const [showRegisterPassword, setShowRegisterPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [registerError, setRegisterError] = useState('')
  const [registerLoading, setRegisterLoading] = useState(false)

  const redirect = new URLSearchParams(location.search).get('redirect')

  useEffect(() => {
    setIsRegisterMode(initialMode === 'register')
    setError('')
    setRegisterError('')
  }, [initialMode])

  const setAuthMode = (next) => {
    if (next === isRegisterMode) return
    setError('')
    setRegisterError('')
    setIsRegisterMode(next)
  }

  const handleLogin = async (event) => {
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

  const handleRegister = async (event) => {
    event.preventDefault()
    setRegisterError('')

    if (register.password.length < 8) {
      setRegisterError('Kata sandi minimal 8 karakter.')
      return
    }
    if (register.confirmPassword !== register.password) {
      setRegisterError('Konfirmasi kata sandi tidak sesuai.')
      return
    }

    setRegisterLoading(true)
    await new Promise((resolve) => setTimeout(resolve, 450))
    setRegisterLoading(false)
    notify('Pendaftaran diterima (demo). Silakan masuk dengan akun Anda.', 'success')
    setEmail(register.email || email)
    setPassword(register.password || 'demo123')
    setAuthMode(false)
  }

  return (
    <div className="w-full max-w-5xl mx-auto">
      <div className="relative w-full min-h-[620px] rounded-xl border border-[#E2DACD] bg-white shadow-sm overflow-hidden flex flex-col md:flex-row">
        {/* Header brand mobile */}
        <div className="flex md:hidden items-center justify-center px-6 py-4 border-b border-[#E2DACD] bg-[#FAF7F2]">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-lg bg-[#F2A93B] flex items-center justify-center text-[#16202E] shadow-sm">
              <Icon name="local_cafe" className="text-[20px]" />
            </div>
            <span className="font-headline-sm text-headline-sm text-[#16202E] tracking-tight font-bold">Kasora POS</span>
          </div>
        </div>

        {/* Sisi Kiri: Form Register (tampil mobile saat mode daftar, selalu tersedia di desktop) */}
        <section
          className={`form-panel w-full md:w-1/2 p-6 sm:p-10 lg:p-12 flex-col justify-center bg-white ${isRegisterMode ? 'flex' : 'hidden md:flex'}`}
          aria-hidden={!isRegisterMode}
        >
          <div className="w-full max-w-sm mx-auto">
            <div className="mb-6">
              <h2 className="font-headline-lg text-headline-lg text-[#16202E]">Daftar Akun Kasora POS</h2>
              <p className="font-body-md text-body-md text-[#514535] mt-1">Mulai kelola outlet Anda dengan lebih rapi.</p>
            </div>
            <form onSubmit={handleRegister} className="space-y-4">
              <div>
                <label className={LABEL_CLASS} htmlFor="register-name">Nama Lengkap</label>
                <input id="register-name" name="name" type="text" required value={register.name} onChange={(e) => setRegister({ ...register, name: e.target.value })} placeholder="Nama lengkap" className={INPUT_CLASS} />
              </div>
              <div>
                <label className={LABEL_CLASS} htmlFor="register-outlet">Nama Outlet</label>
                <input id="register-outlet" name="outlet" type="text" required value={register.outlet} onChange={(e) => setRegister({ ...register, outlet: e.target.value })} placeholder="Nama outlet Anda" className={INPUT_CLASS} />
              </div>
              <div>
                <label className={LABEL_CLASS} htmlFor="register-email">Email</label>
                <input id="register-email" name="email" type="email" required value={register.email} onChange={(e) => setRegister({ ...register, email: e.target.value })} placeholder="nama@outlet.id" className={INPUT_CLASS} />
              </div>
              <PasswordField
                id="register-password"
                label="Kata sandi"
                placeholder="Minimal 8 karakter"
                value={register.password}
                onChange={(e) => setRegister({ ...register, password: e.target.value })}
                show={showRegisterPassword}
                onToggle={() => setShowRegisterPassword((v) => !v)}
                autoComplete="new-password"
                invalid={Boolean(registerError)}
              />
              <PasswordField
                id="register-confirm-password"
                label="Ulangi kata sandi"
                placeholder="Ketik ulang kata sandi"
                value={register.confirmPassword}
                onChange={(e) => setRegister({ ...register, confirmPassword: e.target.value })}
                show={showConfirmPassword}
                onToggle={() => setShowConfirmPassword((v) => !v)}
                autoComplete="new-password"
                invalid={Boolean(registerError)}
              />
              {registerError ? (
                <div className="flex items-start gap-2 rounded-lg border border-error/15 bg-error-container px-3 py-2.5 text-on-error-container">
                  <Icon name="error" className="mt-0.5 text-[16px]" />
                  <span className="text-[12px] leading-5">{registerError}</span>
                </div>
              ) : null}
              <button type="submit" disabled={registerLoading} className={`${PRIMARY_BTN} mt-2 disabled:opacity-60`}>
                {registerLoading ? 'Mengirim...' : 'Daftar Sekarang'}
              </button>
            </form>
            <p className="mt-6 text-center font-body-md text-body-md text-[#514535]">
              Sudah punya akun?
              <button type="button" onClick={() => setAuthMode(false)} className="font-label-md text-label-md text-[#17756D] hover:underline ml-1 cursor-pointer">Masuk</button>
            </p>
          </div>
        </section>

        {/* Sisi Kanan: Form Login (default) */}
        <section
          className={`form-panel w-full md:w-1/2 p-6 sm:p-10 lg:p-12 flex-col justify-center bg-white ${isRegisterMode ? 'hidden md:flex' : 'flex'}`}
          aria-hidden={isRegisterMode}
        >
          <div className="w-full max-w-sm mx-auto">
            <div className="mb-6">
              <h2 className="font-headline-lg text-headline-lg text-[#16202E]">Masuk ke Kasora POS</h2>
              <p className="font-body-md text-body-md text-[#514535] mt-1">Gunakan akun Anda untuk melanjutkan.</p>
            </div>
            <form onSubmit={handleLogin} className="space-y-5">
              <div>
                <label className={LABEL_CLASS} htmlFor="login-email">Email</label>
                <input id="login-email" name="email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="nama@outlet.id" className={INPUT_CLASS} autoComplete="email" />
              </div>
              <PasswordField
                id="login-password"
                label="Kata sandi"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                show={showLoginPassword}
                onToggle={() => setShowLoginPassword((v) => !v)}
              />
              <div className="flex items-center justify-between pt-0.5">
                <label className="inline-flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} className="w-4 h-4 rounded border-[#E2DACD] text-[#16202E] focus:ring-[#F2A93B]/40 accent-[#16202E]" />
                  <span className="font-body-md text-body-md text-[#16202E]">Ingat saya</span>
                </label>
                <Link to={paths.forgotPassword} className="font-label-md text-label-md text-[#17756D] hover:underline">Lupa kata sandi?</Link>
              </div>
              {error ? (
                <div className="flex items-start gap-2 rounded-lg border border-error/15 bg-error-container px-3 py-2.5 text-on-error-container">
                  <Icon name="error" className="mt-0.5 text-[16px]" />
                  <span className="text-[12px] leading-5">{error}</span>
                </div>
              ) : null}
              <button type="submit" disabled={loading} className={`${PRIMARY_BTN} disabled:opacity-60`}>
                {loading ? 'Memproses...' : 'Masuk'}
              </button>
            </form>
            <p className="mt-6 text-center font-body-md text-body-md text-[#514535]">
              Belum punya akun?
              <button type="button" onClick={() => setAuthMode(true)} className="font-label-md text-label-md text-[#17756D] hover:underline ml-1 cursor-pointer">Daftar</button>
            </p>
          </div>
        </section>

        {/* Panel Brand/Visual: bergeser kiri <-> kanan pada desktop */}
        <aside
          className={`sliding-panel hidden md:flex md:absolute md:inset-y-0 md:left-0 md:w-1/2 z-20 flex-col justify-between p-8 lg:p-10 bg-[#FAF7F2] ${isRegisterMode ? 'md:translate-x-full border-l' : 'md:translate-x-0 border-r'} border-[#E2DACD]`}
        >
          {/* Atas: Wordmark & Tagline */}
          <div className="space-y-5">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-lg bg-[#F2A93B] flex items-center justify-center text-[#16202E] shadow-sm">
                <Icon name="local_cafe" className="text-[24px]" />
              </div>
              <div>
                <span className="font-headline-lg text-headline-lg text-[#16202E] tracking-tight block">Kasora POS</span>
              </div>
            </div>
            <div className="space-y-3.5">
              <h1 className="font-headline-lg text-[26px] leading-[34px] font-bold text-[#16202E] tracking-tight">
                Kelola pesanan, menu, dan operasional outlet dengan lebih rapi.
              </h1>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white border border-[#E2DACD] text-[#514535] shadow-sm">
                <Icon name="storefront" className="text-[#17756D] text-[16px]" />
                <span className="font-label-md text-label-md text-[#16202E]">Satu pintu untuk tim platform &amp; merchant</span>
              </div>
            </div>
          </div>

          {/* Tengah: Visual F&B */}
          <div className="my-5 relative rounded-xl overflow-hidden border border-[#E2DACD] bg-white p-2 shadow-sm">
            <img
              className="w-full h-48 lg:h-52 object-cover rounded-lg"
              src={HERO_IMAGE}
              alt="Kopi latte art dan croissant di meja cafe artisan"
            />
          </div>

          {/* Bawah: Ajakan Dinamis */}
          <div className="flex items-center justify-between gap-4 pt-2 border-t border-[#E2DACD]/70">
            <p className="font-body-md text-body-md text-[#514535]">
              {isRegisterMode ? 'Sudah memiliki akun?' : 'Baru pertama kali menggunakan Kasora POS?'}
            </p>
            <button
              type="button"
              onClick={() => setAuthMode(!isRegisterMode)}
              className="shrink-0 px-4 py-2 rounded-lg border border-[#E2DACD] bg-white text-[#17756D] font-label-md text-label-md hover:bg-[#F7F3EC] transition-colors cursor-pointer"
            >
              {isRegisterMode ? 'Masuk ke Akun' : 'Daftar Akun'}
            </button>
          </div>
        </aside>
      </div>

    </div>
  )
}
