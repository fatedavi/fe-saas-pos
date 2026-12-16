import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Badge from '@/components/ui/Badge'
import Button from '@/components/ui/Button'
import Card from '@/components/ui/Card'
import Icon from '@/components/ui/Icon'
import { useToast } from '@/components/feedback/ToastProvider'
import { paths } from '@/routes/paths'

export default function RegisterPage() {
  const navigate = useNavigate()
  const { notify } = useToast()
  const [form, setForm] = useState({
    cafe: '',
    name: '',
    email: '',
    whatsapp: '',
    plan: 'growth',
  })

  const update = (key) => (event) => setForm((current) => ({ ...current, [key]: event.target.value }))

  const handleSubmit = (event) => {
    event.preventDefault()
    notify('Pendaftaran diterima (mock). Admin akan menghubungi via WhatsApp.', 'success')
    navigate(paths.login)
  }

  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-12 md:px-6">
      <div className="grid gap-8 md:grid-cols-[0.85fr_1.15fr]">
        <div>
          <Badge tone="primary">Onboarding</Badge>
          <h1 className="mt-3 text-display-md md:text-[36px]">Daftarkan cafe dalam satu formulir</h1>
          <p className="mt-3 text-body-md text-on-surface-variant">
            Isi data dasar dulu. Setelah akun dibuat, kamu bisa melengkapi logo, foto sampul, jam buka, dan tautan Google Review.
          </p>

          <ul className="mt-6 flex flex-col gap-3">
            {[
              'Subdomain otomatis dengan pengecekan nama',
              'Pilih tema dan layout dengan pratinjau ponsel',
              'Impor menu dari CSV saat paket Growth aktif',
            ].map((item) => (
              <li key={item} className="flex items-start gap-2">
                <Icon name="check_circle" className="mt-0.5 text-[19px] text-secondary" />
                <span className="text-body-sm text-on-surface-variant">{item}</span>
              </li>
            ))}
          </ul>

          <p className="mt-6 text-body-sm text-on-surface-variant">
            Sudah punya akun?{' '}
            <Link to={paths.login} className="font-bold text-primary hover:underline">
              Masuk di sini
            </Link>
          </p>
        </div>

        <Card className="p-5 sm:p-7">
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <label className="flex flex-col gap-1.5">
              <span className="text-label-md font-semibold">Nama cafe</span>
              <input value={form.cafe} onChange={update('cafe')} className="field-input" placeholder="Kopi Ruang Tenang" required />
            </label>

            <div className="grid gap-4 sm:grid-cols-2">
              <label className="flex flex-col gap-1.5">
                <span className="text-label-md font-semibold">Nama pemilik</span>
                <input value={form.name} onChange={update('name')} className="field-input" placeholder="Nama lengkap" required />
              </label>
              <label className="flex flex-col gap-1.5">
                <span className="text-label-md font-semibold">WhatsApp</span>
                <input value={form.whatsapp} onChange={update('whatsapp')} className="field-input" placeholder="08xxxxxxxxxx" required />
              </label>
            </div>

            <label className="flex flex-col gap-1.5">
              <span className="text-label-md font-semibold">Email</span>
              <input type="email" value={form.email} onChange={update('email')} className="field-input" placeholder="nama@cafe.id" required />
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="text-label-md font-semibold">Paket awal</span>
              <select value={form.plan} onChange={update('plan')} className="field-input">
                <option value="standard">Standard — Rp 299 rb</option>
                <option value="growth">Growth — Rp 499 rb</option>
                <option value="pro">Pro — Rp 799 rb</option>
              </select>
            </label>

            <label className="flex items-start gap-2 rounded-2xl bg-surface-container-low p-3">
              <input type="checkbox" required className="mt-1 h-4 w-4 accent-[#835400]" />
              <span className="text-body-sm text-on-surface-variant">
                Saya setuju data digunakan untuk onboarding dan dihubungi oleh admin platform.
              </span>
            </label>

            <Button type="submit" size="lg" iconRight="arrow_forward">
              Kirim pendaftaran
            </Button>
          </form>
        </Card>
      </div>
    </div>
  )
}
