import PlaceholderPage from '@/components/ui/PlaceholderPage'

export function TenantDashboardPage() {
  return (
    <PlaceholderPage
      eyebrow="Dashboard Merchant"
      title="Dashboard"
      description="Ringkasan operasional hari ini: omzet, pesanan, menu terlaris, dan stok menipis."
      notes={[
        'Omzet hari ini, minggu, dan bulan',
        'Jumlah pesanan dan status kasir',
        'Menu terlaris dan jam tersibuk',
        'Peringatan stok menipis',
      ]}
    />
  )
}

export function OrdersPage() {
  return (
    <PlaceholderPage
      eyebrow="Dashboard Merchant"
      title="Pesanan"
      description="Daftar pesanan dari meja, status, dan riwayat transaksi."
      notes={[
        'Filter status baru, diproses, selesai',
        'Detail item dan catatan pelanggan',
        'Nomor meja dan waktu pesanan',
        'Ekspor riwayat pesanan',
      ]}
    />
  )
}

export function ProductsPage() {
  return (
    <PlaceholderPage
      eyebrow="Dashboard Merchant"
      title="Produk"
      description="Katalog menu: kategori, item, harga, foto, opsi, dan status habis."
      notes={[
        'CRUD kategori dan item menu',
        'Opsi ukuran, level gula, dan tambahan',
        'Tandai habis satu tap',
        'Impor menu dari CSV',
      ]}
    />
  )
}

export function InventoryPage() {
  return (
    <PlaceholderPage
      eyebrow="Dashboard Merchant"
      title="Stok"
      description="Inventory ringan: bahan, stok masuk, opname, dan peringatan stok menipis."
      notes={[
        'Master bahan dan satuan',
        'Catat stok masuk dari supplier',
        'Stok opname dan waste',
        'Peringatan lewat WhatsApp atau email',
      ]}
    />
  )
}

export function ReportsPage() {
  return (
    <PlaceholderPage
      eyebrow="Dashboard Merchant"
      title="Laporan"
      description="Laporan bulanan: tap, klik review, pesanan, dan menu terlaris."
      notes={[
        'Ringkasan satu layar terbaca 30 detik',
        'Perbandingan dengan bulan lalu',
        'Ekspor CSV untuk paket Pro',
        'Kirim ulang laporan via email',
      ]}
    />
  )
}

export function StaffPage() {
  return (
    <PlaceholderPage
      eyebrow="Dashboard Merchant"
      title="Karyawan"
      description="Kelola akun staf, peran, dan akses ke layar kasir."
      notes={[
        'Tambah dan nonaktifkan akun kasir',
        'Atur peran dan izin',
        'Riwayat aktivitas staf',
        'Undang staf lewat email atau WhatsApp',
      ]}
    />
  )
}

export function AppearancePage() {
  return (
    <PlaceholderPage
      eyebrow="Dashboard Merchant"
      title="Tampilan"
      description="Pilih tema, layout, warna, dan konten halaman tap serta website."
      notes={[
        '10 tema dan 3 layout',
        'Pratinjau ponsel langsung',
        'Logo, foto sampul, dan galeri',
        'Tautan Google Review dan sosial media',
      ]}
    />
  )
}

export function SubscriptionPage() {
  return (
    <PlaceholderPage
      eyebrow="Dashboard Merchant"
      title="Langganan"
      description="Paket aktif, tanggal tagih, dan riwayat pembayaran."
      notes={[
        'Paket aktif dan fitur tersedia',
        'Unduh invoice dan riwayat bayar',
        'Naik atau turun paket',
        'Status masa tenggang',
      ]}
    />
  )
}

export function TenantSettingsPage() {
  return (
    <PlaceholderPage
      eyebrow="Dashboard Merchant"
      title="Pengaturan"
      description="Profil merchant, jam buka, subdomain, dan saklar fitur."
      notes={[
        'Profil, alamat, dan jam buka',
        'Subdomain dan domain sendiri',
        'Saklar pesanan dari meja',
        'Keamanan akun dan sesi',
      ]}
    />
  )
}