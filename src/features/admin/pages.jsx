import { useParams } from 'react-router-dom'
import PlaceholderPage from '@/components/ui/PlaceholderPage'

export function AdminDashboardPage() {
  return (
    <PlaceholderPage
      eyebrow="Admin Platform"
      title="Dashboard"
      description="Ringkasan kesehatan platform: MRR, merchant aktif, churn, dan stok kartu NFC."
      notes={[
        'Kartu MRR, merchant aktif, dan merchant baru',
        'Tabel merchant dengan status tagihan',
        'Aksi cepat pengingat dan penangguhan',
        'Ringkasan kesehatan server',
      ]}
    />
  )
}

export function MerchantsPage() {
  return (
    <PlaceholderPage
      eyebrow="Admin Platform"
      title="Merchant"
      description="Daftar seluruh merchant, status langganan, paket, dan subdomain."
      notes={[
        'Pencarian dan filter status merchant',
        'Detail merchant dan catatan internal',
        'Impersonate dengan log audit',
        'Status aktif, uji coba, dan tangguhkan',
      ]}
    />
  )
}

export function MerchantDetailPage() {
  const { merchantId } = useParams()

  return (
    <PlaceholderPage
      eyebrow="Admin Platform"
      title={`Detail Merchant ${merchantId || ''}`}
      description="Profil merchant, langganan berjalan, stok kartu NFC, dan riwayat aktivitas."
      notes={[
        'Profil dan pengaturan merchant',
        'Riwayat invoice dan pembayaran',
        'Kartu NFC terpasang dan tap terakhir',
        'Catatan internal dan tindakan admin',
      ]}
    />
  )
}

export function PlansPage() {
  return (
    <PlaceholderPage
      eyebrow="Admin Platform"
      title="Paket & Fitur"
      description="Kelola paket dan fitur per paket dari satu sumber kebenaran."
      notes={[
        'CRUD paket dan harga',
        'Feature flag per paket',
        'Bandingkan fitur antar paket',
        'Riwayat perubahan paket',
      ]}
    />
  )
}

export function SubscriptionsPage() {
  return (
    <PlaceholderPage
      eyebrow="Admin Platform"
      title="Langganan"
      description="Pantau siklus langganan, perpanjangan, dan status masa tenggang."
      notes={[
        'Daftar langganan aktif dan jatuh tempo',
        'Naik/turun paket',
        'Masa tenggang dan penangguhan',
        'Riwayat perubahan status',
      ]}
    />
  )
}

export function InvoicesPage() {
  return (
    <PlaceholderPage
      eyebrow="Admin Platform"
      title="Tagihan"
      description="Tagihan bulanan, pembayaran manual, dan pengingat otomatis."
      notes={[
        'Daftar invoice dan status bayar',
        'Konfirmasi transfer manual',
        'Pengingat H-3 dan jatuh tempo',
        'Ekspor rekap tagihan',
      ]}
    />
  )
}

export function NfcStockPage() {
  return (
    <PlaceholderPage
      eyebrow="Admin Platform"
      title="Stok NFC"
      description="Kelola stok kartu, stand, dan stiker NFC per merchant."
      notes={[
        'Stok kartu tersedia dan terpasang',
        'Riwayat pemesanan stok',
        'Penugasan kartu ke merchant',
        'Tautan pendek dan penggantian tujuan',
      ]}
    />
  )
}

export function AuditLogPage() {
  return (
    <PlaceholderPage
      eyebrow="Admin Platform"
      title="Audit Log"
      description="Jejak aktivitas penting untuk keamanan dan kepatuhan."
      notes={[
        'Filter aktor, aksi, dan periode',
        'Detail before/after perubahan',
        'Log login dan impersonasi',
        'Ekspor audit log',
      ]}
    />
  )
}
