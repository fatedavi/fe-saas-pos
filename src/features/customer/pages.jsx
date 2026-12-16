import { useEffect, useState } from 'react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import Badge from '@/components/ui/Badge'
import Button from '@/components/ui/Button'
import Card from '@/components/ui/Card'
import Icon from '@/components/ui/Icon'
import PlaceholderPage from '@/components/ui/PlaceholderPage'
import { useToast } from '@/components/feedback/ToastProvider'
import { api } from '@/lib/api'
import { formatRupiah } from '@/lib/format'
import { paths } from '@/routes/paths'
import MenuThemeRenderer, { DEFAULT_MENU, DEFAULT_MERCHANT } from '@/features/appearance/components/MenuThemeRenderer'
import { resolveAppearanceConfig } from '@/features/appearance/themes/catalog'

const sampleMenu = [
  { name: 'Kopi Susu Aren', category: 'Kopi', price: 25000 },
  { name: 'V60 Gayo', category: 'Manual Brew', price: 30000 },
  { name: 'Croissant Butter', category: 'Makanan', price: 28000 },
]

export function TapPage() {
  const { slug } = useParams()
  const { notify } = useToast()
  const merchantSlug = slug || 'ruang-tenang'

  const unavailable = (label) => notify(`${label} belum diatur untuk merchant ini.`, 'info')

  return (
    <div className="animate-fade-up">
      <div className="overflow-hidden rounded-3xl bg-surface-container-lowest shadow-soft ring-1 ring-outline-variant/30">
        <div className="h-28 bg-[linear-gradient(135deg,_#f2a93b,_#ffddb5_55%,_#9cefe4)]" />
        <div className="px-4 pb-5">
          <div className="-mt-8 flex h-16 w-16 items-center justify-center rounded-2xl bg-surface-container-lowest text-primary shadow-medium ring-4 ring-surface">
            <Icon name="local_cafe" className="text-[30px]" />
          </div>
          <div className="mt-3 flex items-start justify-between gap-2">
            <div>
              <h1 className="text-headline-md capitalize">{merchantSlug.replace(/-/g, ' ')}</h1>
              <p className="text-body-sm text-on-surface-variant">Jakarta Selatan · Buka 08.00–22.00</p>
            </div>
            <Badge tone="secondary" dot>
              4.9
            </Badge>
          </div>

          <div className="mt-5 flex flex-col gap-2">
            <Button size="lg" icon="star" onClick={() => unavailable('Tautan Google Review')} className="w-full">
              Beri review di Google
            </Button>
            <Button as={Link} to={paths.customer.menu(merchantSlug)} variant="outline" size="lg" icon="restaurant_menu" className="w-full">
              Lihat menu digital
            </Button>
            <div className="grid grid-cols-3 gap-2">
              <Button variant="ghost" size="sm" icon="language" onClick={() => unavailable('Website')} className="w-full bg-surface-container-low">
                Website
              </Button>
              <Button variant="ghost" size="sm" icon="photo_camera" onClick={() => unavailable('Instagram')} className="w-full bg-surface-container-low">
                Instagram
              </Button>
              <Button variant="ghost" size="sm" icon="chat" onClick={() => unavailable('WhatsApp')} className="w-full bg-surface-container-low">
                WhatsApp
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3">
        <Card className="p-4">
          <Icon name="wifi" className="text-[21px] text-secondary" />
          <p className="mt-2 text-label-sm font-bold">Wi-Fi tamu</p>
          <p className="text-body-sm text-[12px] text-on-surface-variant">Tersedia di kasir</p>
        </Card>
        <Card className="p-4">
          <Icon name="table_restaurant" className="text-[21px] text-tertiary" />
          <p className="mt-2 text-label-sm font-bold">Pesan dari meja</p>
          <p className="text-body-sm text-[12px] text-on-surface-variant">Aktif untuk Growth</p>
        </Card>
      </div>
    </div>
  )
}

function pickData(res) {
  return res?.data ?? res ?? {}
}

export function MenuPage() {
  const { slug } = useParams()
  const [params] = useSearchParams()
  const merchantSlug = slug || 'ruang-tenang'
  const [appearance, setAppearance] = useState(null)
  const [merchant, setMerchant] = useState({ ...DEFAULT_MERCHANT, slug: merchantSlug, name: merchantSlug.replace(/-/g, ' ') })
  const [menu, setMenu] = useState(DEFAULT_MENU)

  useEffect(() => {
    let alive = true
    const load = async () => {
      const queryConfig = {
        layout: params.get('layout') || undefined,
        theme: params.get('theme') || undefined,
        filePath: params.get('filePath') || params.get('file_path') || undefined,
        templateId: params.get('templateId') || params.get('template_id') || undefined,
      }

      const [appearanceRes, merchantRes, menuRes] = await Promise.allSettled([
        api.get(`/public/merchants/${merchantSlug}/appearance`),
        api.get(`/public/merchants/${merchantSlug}`),
        api.get(`/public/merchants/${merchantSlug}/menu`),
      ])

      if (!alive) return

      const appearancePayload = appearanceRes.status === 'fulfilled' ? pickData(appearanceRes.value) : queryConfig
      setAppearance(resolveAppearanceConfig({ ...queryConfig, ...appearancePayload }))

      if (merchantRes.status === 'fulfilled') {
        const m = pickData(merchantRes.value)
        setMerchant((prev) => ({ ...prev, ...m, name: m.name ?? prev.name, slug: m.slug ?? merchantSlug }))
      }

      if (menuRes.status === 'fulfilled') {
        const payload = menuRes.value
        const items = Array.isArray(payload?.data) ? payload.data : Array.isArray(payload) ? payload : payload?.data?.items
        if (Array.isArray(items) && items.length) setMenu(items)
      }
    }
    load()
    return () => { alive = false }
  }, [merchantSlug, params])

  const config = resolveAppearanceConfig(appearance || { layout: params.get('layout'), theme: params.get('theme'), filePath: params.get('filePath') })

  return (
    <div className="animate-fade-up -mx-4 -mt-5">
      <MenuThemeRenderer config={config} merchant={merchant} menu={menu} options={{ showCover: true, showBestseller: true }} />
      <div className="px-4 pb-2 pt-3">
        <Button as={Link} to={paths.customer.cart(merchantSlug)} size="lg" icon="shopping_bag" className="w-full">
          Lihat keranjang
        </Button>
      </div>
    </div>
  )
}

export function CartPage() {
  const { slug } = useParams()
  const merchantSlug = slug || 'ruang-tenang'

  return (
    <div className="animate-fade-up">
      <div className="flex items-end justify-between gap-2">
        <div>
          <p className="text-label-sm font-bold uppercase tracking-wider text-primary">Keranjang</p>
          <h1 className="mt-1 text-headline-md">Review pesanan</h1>
        </div>
        <Badge tone="neutral">0 item</Badge>
      </div>

      <Card className="mt-4 flex flex-col items-center px-4 py-10 text-center">
        <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-surface-container text-outline">
          <Icon name="shopping_bag" className="text-[26px]" />
        </span>
        <p className="mt-3 text-headline-sm">Keranjang masih kosong</p>
        <p className="mt-1 text-body-sm text-on-surface-variant">Tambahkan item dari menu untuk mulai memesan.</p>
        <Button as={Link} to={paths.customer.menu(merchantSlug)} size="sm" className="mt-4" icon="restaurant_menu">
          Buka menu
        </Button>
      </Card>

      <Card className="mt-3">
        <div className="flex items-center justify-between text-body-sm text-on-surface-variant">
          <span>Subtotal</span>
          <span>{formatRupiah(0)}</span>
        </div>
        <div className="mt-2 flex items-center justify-between text-body-sm text-on-surface-variant">
          <span>Pajak 10%</span>
          <span>{formatRupiah(0)}</span>
        </div>
        <div className="mt-3 flex items-center justify-between border-t border-outline-variant/40 pt-3">
          <span className="text-label-md font-bold">Total</span>
          <span className="text-price text-primary">{formatRupiah(0)}</span>
        </div>
        <p className="mt-2 text-body-sm text-[12px] text-on-surface-variant">Pembayaran dilakukan di kasir.</p>
      </Card>
    </div>
  )
}

export function OrderStatusPage() {
  const { orderId } = useParams()

  return (
    <PlaceholderPage
      eyebrow="Status pesanan"
      title={`Pesanan ${orderId || ''}`}
      description="Pelanggan melihat status pesanan dan instruksi bayar di kasir."
      notes={[
        'Timeline baru, diproses, selesai',
        'Nomor pesanan dan nomor meja',
        'Instruksi pembayaran di kasir',
        'Auto-refresh status dari server',
      ]}
    />
  )
}
