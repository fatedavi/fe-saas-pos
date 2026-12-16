import { Link, useParams } from 'react-router-dom'
import Badge from '@/components/ui/Badge'
import Button from '@/components/ui/Button'
import Card from '@/components/ui/Card'
import Icon from '@/components/ui/Icon'
import PlaceholderPage from '@/components/ui/PlaceholderPage'
import { useToast } from '@/components/feedback/ToastProvider'
import { formatRupiah } from '@/lib/format'
import { paths } from '@/routes/paths'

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

export function MenuPage() {
  const { slug } = useParams()
  const merchantSlug = slug || 'ruang-tenang'

  return (
    <div className="animate-fade-up">
      <div className="flex items-end justify-between gap-2">
        <div>
          <p className="text-label-sm font-bold uppercase tracking-wider text-primary">Menu digital</p>
          <h1 className="mt-1 text-headline-md">Pilih menu favoritmu</h1>
        </div>
        <Badge tone="primary">3 item</Badge>
      </div>

      <div className="mt-4 flex flex-col gap-3">
        {sampleMenu.map((item) => (
          <div key={item.name} className="flex items-center gap-3 rounded-3xl bg-surface-container-lowest p-3 shadow-soft ring-1 ring-outline-variant/30">
            <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-surface-container text-primary">
              <Icon name={item.category === 'Makanan' ? 'bakery_dining' : 'local_cafe'} className="text-[26px]" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-label-md font-bold">{item.name}</p>
              <p className="text-body-sm text-[12px] text-on-surface-variant">{item.category}</p>
              <p className="mt-1 text-label-md font-bold text-primary">{formatRupiah(item.price)}</p>
            </div>
            <button type="button" className="flex h-9 w-9 items-center justify-center rounded-full bg-primary-container text-on-primary-container" aria-label={`Tambah ${item.name}`}>
              <Icon name="add" className="text-[20px]" />
            </button>
          </div>
        ))}
      </div>

      <Button as={Link} to={paths.customer.cart(merchantSlug)} size="lg" icon="shopping_bag" className="mt-5 w-full">
        Lihat keranjang
      </Button>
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
