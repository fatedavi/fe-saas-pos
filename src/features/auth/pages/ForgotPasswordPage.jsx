import { useState } from 'react'
import { Link } from 'react-router-dom'
import Button from '@/components/ui/Button'
import Icon from '@/components/ui/Icon'
import { useToast } from '@/components/feedback/ToastProvider'
import { paths } from '@/routes/paths'

export default function ForgotPasswordPage() {
  const { notify } = useToast()
  const [email, setEmail] = useState('')
  const [sent, setSent] = useState(false)

  const handleSubmit = (event) => {
    event.preventDefault()
    setSent(true)
    notify('Tautan reset dikirim (mock).', 'success')
  }

  return (
    <div>
      <span className="text-label-sm font-bold uppercase tracking-wider text-primary">Pemulihan akun</span>
      <h1 className="mt-1 text-headline-lg">Lupa kata sandi</h1>
      <p className="mt-1 text-body-sm text-on-surface-variant">
        Masukkan email akun. Di produksi, tautan reset akan dikirim lewat email atau WhatsApp.
      </p>

      {sent ? (
        <div className="mt-6 rounded-2xl bg-secondary-container/50 p-4 text-on-secondary-container">
          <div className="flex items-start gap-2">
            <Icon name="mark_email_read" className="text-[21px]" />
            <div>
              <p className="text-label-md font-bold">Tautan dikirim</p>
              <p className="mt-1 text-body-sm">
                Cek kotak masuk untuk {email || 'email kamu'}. Backend belum terhubung, jadi ini masih simulasi.
              </p>
            </div>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4">
          <label className="flex flex-col gap-1.5">
            <span className="text-label-md font-semibold">Email</span>
            <input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className="field-input"
              placeholder="nama@cafe.id"
              required
            />
          </label>
          <Button type="submit" size="lg" icon="send">
            Kirim tautan reset
          </Button>
        </form>
      )}

      <p className="mt-6 text-center text-body-sm text-on-surface-variant">
        Ingat sandi?{' '}
        <Link to={paths.login} className="font-bold text-primary hover:underline">
          Kembali masuk
        </Link>
      </p>
    </div>
  )
}
