import { Link } from 'react-router-dom'
import Badge from '@/components/ui/Badge'
import Button from '@/components/ui/Button'
import Card from '@/components/ui/Card'
import Icon from '@/components/ui/Icon'
import { env } from '@/config/env'
import { paths } from '@/routes/paths'

const modules = [
  { icon: 'storefront', title: 'Merchant & Onboarding', body: 'Profil cafe, subdomain, jam buka, dan staf dalam satu alur.' },
  { icon: 'menu_book', title: 'Menu Digital', body: 'Kategori, item, foto, harga, opsi, dan status habis.' },
  { icon: 'receipt_long', title: 'Pesanan & Kasir', body: 'Pesanan dari meja, layar kasir, dan status pesanan.' },
  { icon: 'inventory_2', title: 'Stok Ringan', body: 'Bahan, stok masuk, opname, dan peringatan stok menipis.' },
  { icon: 'insert_chart', title: 'Laporan Bulanan', body: 'Tap, klik review, pesanan, dan menu terlaris.' },
  { icon: 'workspace_premium', title: 'Langganan', body: 'Paket, tagihan, masa tenggang, dan penangguhan.' },
]

const plans = [
  { name: 'Standard', price: 'Rp 299 rb', note: 'Halaman tap, website, 10 tema', tone: 'neutral' },
  { name: 'Growth', price: 'Rp 499 rb', note: 'Menu digital, pesanan meja, kasir', tone: 'primary', featured: true },
  { name: 'Pro', price: 'Rp 799 rb', note: 'Laporan dashboard, inventory resep', tone: 'tertiary' },
]

const flow = [
  { step: '01', title: 'Daftar & pilih paket', body: 'Isi profil cafe, pilih tema, dan atur jam buka.' },
  { step: '02', title: 'Tempel kartu NFC', body: 'Pelanggan tap kartu atau scan QR untuk membuka halaman cafe.' },
  { step: '03', title: 'Terima pesanan', body: 'Pesanan masuk ke layar kasir, laporan tersusun otomatis.' },
]

export default function PlatformLandingPage() {
  return (
    <div>
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_#ffddb5_0%,_transparent_45%),radial-gradient(circle_at_bottom_left,_#9cefe4_0%,_transparent_40%)] opacity-70" />
        <div className="relative mx-auto grid w-full max-w-6xl gap-10 px-4 py-16 md:grid-cols-[1.1fr_0.9fr] md:px-6 md:py-24">
          <div className="animate-fade-up">
            <Badge tone="primary" dot>
              Platform SaaS untuk cafe & resto UMKM
            </Badge>
            <h1 className="mt-4 text-display-lg tracking-tight md:text-[54px] md:leading-[1.05]">
              Satu tap, cafe kamu langsung hidup di HP pelanggan.
            </h1>
            <p className="mt-4 max-w-xl text-body-lg text-on-surface-variant">
              {env.appName} menggabungkan halaman NFC, menu digital, pesanan dari meja, kasir, dan laporan dalam satu platform yang bisa diatur sendiri oleh pemilik cafe.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button as={Link} to={paths.register} size="lg" iconRight="arrow_forward">
                Mulai onboarding
              </Button>
              <Button as={Link} to={paths.login} variant="outline" size="lg" icon="login">
                Coba akun demo
              </Button>
            </div>

            <div className="mt-10 grid max-w-lg grid-cols-3 gap-3">
              {[
                { value: '< 1 jam', label: 'Onboarding cafe' },
                { value: '< 2 s', label: 'Muat halaman tap' },
                { value: '3 fase', label: 'Rilis bertahap' },
              ].map((stat) => (
                <div key={stat.label} className="rounded-2xl bg-surface-container-lowest/80 p-3 ring-1 ring-outline-variant/30 backdrop-blur">
                  <p className="text-headline-md">{stat.value}</p>
                  <p className="mt-0.5 text-label-sm text-on-surface-variant">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative animate-fade-up" style={{ animationDelay: '120ms' }}>
            <div className="relative mx-auto w-full max-w-[330px] rounded-[2.5rem] border-[6px] border-inverse-surface bg-surface-container-lowest p-3 shadow-strong">
              <div className="absolute left-1/2 top-2 h-1.5 w-16 -translate-x-1/2 rounded-full bg-inverse-surface/20" />
              <div className="mt-4 overflow-hidden rounded-[1.8rem] bg-surface">
                <div className="h-28 bg-[linear-gradient(135deg,_#f2a93b,_#ffddb5_55%,_#9cefe4)]" />
                <div className="px-4 pb-5">
                  <div className="-mt-8 flex h-16 w-16 items-center justify-center rounded-2xl bg-surface-container-lowest text-primary shadow-medium ring-4 ring-surface">
                    <Icon name="local_cafe" className="text-[30px]" />
                  </div>
                  <h2 className="mt-3 text-headline-sm">Ruang Tenang</h2>
                  <p className="text-body-sm text-on-surface-variant">Kopi & ruang kerja, Jakarta Selatan</p>
                  <div className="mt-4 flex flex-col gap-2">
                    <div className="flex items-center gap-2 rounded-xl bg-primary-container px-3 py-2.5 text-on-primary-container">
                      <Icon name="star" className="text-[19px]" filled />
                      <span className="text-label-md font-bold">Beri review di Google</span>
                    </div>
                    <div className="flex items-center gap-2 rounded-xl bg-surface-container-low px-3 py-2.5">
                      <Icon name="restaurant_menu" className="text-[19px] text-secondary" />
                      <span className="text-label-md">Lihat menu digital</span>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <div className="flex items-center gap-1.5 rounded-xl bg-surface-container-low px-3 py-2">
                        <Icon name="photo_camera" className="text-[17px] text-tertiary" />
                        <span className="text-label-sm">Instagram</span>
                      </div>
                      <div className="flex items-center gap-1.5 rounded-xl bg-surface-container-low px-3 py-2">
                        <Icon name="chat" className="text-[17px] text-secondary" />
                        <span className="text-label-sm">WhatsApp</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="modul" className="mx-auto w-full max-w-6xl px-4 py-16 md:px-6">
        <div className="max-w-2xl">
          <Badge tone="secondary">Modul</Badge>
          <h2 className="mt-3 text-headline-lg md:text-[34px]">Fondasi yang tumbuh mengikuti kebutuhan cafe</h2>
          <p className="mt-2 text-body-md text-on-surface-variant">
            Mulai dari halaman tap yang berguna sendiri, lalu tambah menu, pesanan, stok, dan laporan saat pilot membuktikan kebutuhannya.
          </p>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {modules.map((module) => (
            <Card key={module.title} className="transition-transform hover:-translate-y-1">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary-container/25 text-primary">
                <Icon name={module.icon} className="text-[22px]" />
              </span>
              <h3 className="mt-4 text-headline-sm">{module.title}</h3>
              <p className="mt-1 text-body-sm text-on-surface-variant">{module.body}</p>
            </Card>
          ))}
        </div>
      </section>

      <section id="alur" className="bg-surface-container-low py-16">
        <div className="mx-auto w-full max-w-6xl px-4 md:px-6">
          <div className="max-w-2xl">
            <Badge tone="tertiary">Cara kerja</Badge>
            <h2 className="mt-3 text-headline-lg">Dari daftar sampai pesanan pertama</h2>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {flow.map((item) => (
              <div key={item.step} className="rounded-3xl bg-surface-container-lowest p-5 ring-1 ring-outline-variant/30">
                <span className="text-display-md text-[34px] font-extrabold text-primary/30">{item.step}</span>
                <h3 className="mt-2 text-headline-sm">{item.title}</h3>
                <p className="mt-1 text-body-sm text-on-surface-variant">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="harga" className="mx-auto w-full max-w-6xl px-4 py-16 md:px-6">
        <div className="max-w-2xl">
          <Badge tone="primary">Harga</Badge>
          <h2 className="mt-3 text-headline-lg">Paket sederhana, tanpa setup rumit</h2>
          <p className="mt-2 text-body-md text-on-surface-variant">Harga usulan pilot. Fitur mengikuti paket dan saklar per merchant.</p>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative rounded-3xl p-6 ring-1 ${
                plan.featured
                  ? 'bg-inverse-surface text-inverse-on-surface ring-inverse-surface shadow-strong'
                  : 'bg-surface-container-lowest ring-outline-variant/30'
              }`}
            >
              {plan.featured && (
                <span className="absolute right-4 top-4">
                  <Badge tone="primary">Paling cocok</Badge>
                </span>
              )}
              <p className="text-label-md font-bold uppercase tracking-wider opacity-70">{plan.name}</p>
              <p className="mt-3 text-display-md text-[32px] font-extrabold">{plan.price}</p>
              <p className="text-body-sm opacity-70">/ bulan</p>
              <p className={`mt-4 text-body-sm ${plan.featured ? 'text-surface-container-high' : 'text-on-surface-variant'}`}>
                {plan.note}
              </p>
              <Button
                as={Link}
                to={paths.register}
                variant={plan.featured ? 'primary' : 'outline'}
                className="mt-6 w-full"
                size="sm"
              >
                Pilih {plan.name}
              </Button>
            </div>
          ))}
        </div>
      </section>

      <section className="px-4 pb-16 md:px-6">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-start justify-between gap-4 rounded-[2rem] bg-primary-container p-6 text-on-primary-container md:flex-row md:items-center md:p-10">
          <div>
            <h2 className="text-headline-lg">Siap membawa cafe kamu online?</h2>
            <p className="mt-1 text-body-md">Onboarding kurang dari satu jam, setup gratis.</p>
          </div>
          <Button as={Link} to={paths.register} variant="dark" size="lg" iconRight="arrow_forward">
            Daftarkan cafe
          </Button>
        </div>
      </section>
    </div>
  )
}
