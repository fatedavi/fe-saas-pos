import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Button from '@/components/ui/Button'
import { useToast } from '@/components/feedback/ToastProvider'
import { paths } from '@/routes/paths'

export default function ResetPasswordPage() {
  const navigate = useNavigate()
  const { notify } = useToast()
  const [password, setPassword] = useState('')
  const [confirmation, setConfirmation] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()

    if (password.length < 8) {
      setError('Kata sandi minimal 8 karakter.')
      return
    }

    if (password !== confirmation) {
      setError('Konfirmasi kata sandi belum sama.')
      return
    }

    setError('')
    notify('Kata sandi berhasil diubah (mock).', 'success')
    navigate(paths.login, { replace: true })
  }

  return (
    <div>
      <span className="text-label-sm font-bold uppercase tracking-wider text-primary">Pemulihan akun</span>
      <h1 className="mt-1 text-headline-lg">Buat sandi baru</h1>
      <p className="mt-1 text-body-sm text-on-surface-variant">
        Minimal 8 karakter. Gunakan kombinasi huruf dan angka.
      </p>

      <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4">
        <label className="flex flex-col gap-1.5">
          <span className="text-label-md font-semibold">Kata sandi baru</span>
          <input
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            className="field-input"
            placeholder="••••••••"
            required
          />
        </label>

        <label className="flex flex-col gap-1.5">
          <span className="text-label-md font-semibold">Ulangi kata sandi</span>
          <input
            type="password"
            value={confirmation}
            onChange={(event) => setConfirmation(event.target.value)}
            className="field-input"
            placeholder="••••••••"
            required
          />
        </label>

        {error && <p className="text-body-sm text-error">{error}</p>}

        <Button type="submit" size="lg" icon="lock_reset">
          Simpan kata sandi
        </Button>
      </form>

      <p className="mt-6 text-center text-body-sm text-on-surface-variant">
        <Link to={paths.login} className="font-bold text-primary hover:underline">
          Kembali masuk
        </Link>
      </p>
    </div>
  )
}
