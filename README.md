# SantaiPOS Frontend

Frontend platform SaaS manajemen restoran / F&B. Setup awal berisi routing role-based, struktur per fitur, layout shell, mock auth, dan environment config. Backend dan UI final belum termasuk.

## Stack

- Vite 7 + React 19 (JavaScript / `.jsx`)
- React Router 7 (`createBrowserRouter`)
- Tailwind CSS 3 dengan token design system Stitch
- Path alias `@` → `src`

## Menjalankan

```bash
npm install
npm run dev
```

Buka `http://localhost:5173`. Untuk build produksi:

```bash
npm run build
npm run preview
```

## Environment

Salin `.env.example` ke `.env` lalu sesuaikan.

| Variabel | Default | Fungsi |
|---|---|---|
| `VITE_APP_NAME` | `SantaiPOS` | Nama aplikasi di UI |
| `VITE_APP_ENV` | `development` | Penanda environment |
| `VITE_APP_URL` | origin browser | URL publik aplikasi |
| `VITE_API_BASE_URL` | `/api` | Base URL API |
| `VITE_ENABLE_MOCK` | `true` | Mode data mock |
| `VITE_DEFAULT_MERCHANT_SLUG` | `ruang-tenang` | Slug merchant untuk preview pelanggan |

Konfigurasi dibaca lewat `src/config/env.js`. Jangan akses `import.meta.env` langsung dari komponen.

## Struktur

```
src/
├─ app/            # Root app & providers
├─ components/
│  ├─ feedback/    # Toast
│  ├─ layout/      # Public, Auth, Admin, Tenant, Customer, Cashier
│  └─ ui/          # Button, Badge, Card, Icon, PageHeader, Placeholder
├─ config/         # env, roles, navigation
├─ features/
│  ├─ auth/        # Login, lupa sandi, reset, AuthContext
│  ├─ public/      # Landing platform, pendaftaran
│  ├─ customer/    # Tap page, menu, keranjang, status pesanan
│  ├─ admin/       # Panel admin platform
│  ├─ tenant/      # Dashboard merchant
│  ├─ cashier/     # Layar kasir / POS
│  └─ errors/      # 403 & 404
├─ lib/            # api, storage, format
├─ routes/         # paths, guards, router
└─ styles/         # Tailwind + base style
```

## Peta Route

| Area | Path | Akses |
|---|---|---|
| Public | `/`, `/daftar` | Semua |
| Auth | `/login`, `/lupa-password`, `/reset-password` | Guest |
| Pelanggan | `/m/:slug`, `/m/:slug/menu`, `/m/:slug/cart`, `/m/:slug/pesanan/:orderId` | Publik |
| Admin | `/admin`, `/admin/merchants`, `/admin/merchants/:merchantId`, `/admin/plans`, `/admin/subscriptions`, `/admin/invoices`, `/admin/nfc`, `/admin/audit`, `/admin/pengaturan` | `platform_admin` |
| Merchant | `/app`, `/app/pesanan`, `/app/produk`, `/app/stok`, `/app/laporan`, `/app/karyawan`, `/app/tampilan`, `/app/langganan`, `/app/pengaturan` | `owner`, `manager` |
| Kasir | `/pos` | `owner`, `manager`, `cashier` |
| Error | `/403`, `*` | Semua |

Guard ada di `src/routes/guards.jsx`. Redirect setelah login mengikuti `ROLE_HOME` di `src/config/roles.js`.

## Akun Demo

Auth masih mock di `src/features/auth/context/AuthContext.jsx`. Kata sandi bebas (contoh: `demo123`).

| Email | Role | Landing |
|---|---|---|
| `admin@santaipos.id` | Admin Platform | `/admin` |
| `owner@ruangtenang.id` | Pemilik | `/app` |
| `manager@ruangtenang.id` | Manajer | `/app` |
| `kasir@ruangtenang.id` | Kasir | `/pos` |
| `gudang@ruangtenang.id` | Staff Gudang | `/app/stok` |

## Catatan

- `src/lib/api.js` sudah menyiapkan wrapper `fetch`, token, dan error handling. Belum ada request nyata.
- `VITE_ENABLE_MOCK=true` menandai mode mock; ganti auth mock dengan API saat backend siap.
- Halaman fitur masih placeholder. Komponen visual final menunggu desain baru.
- Aset gambar lama di `public/assets` dipertahankan sebagai placeholder.
