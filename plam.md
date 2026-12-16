# SantaiPOS Frontend — Ringkasan Proyek

## Gambaran
Frontend untuk platform SaaS manajemen restoran/F&B **SantaiPOS**. Fokus saat ini: shell role-based, routing, auth mock, dan implementasi UI statis (desain Stitch) untuk modul prioritas. Belum terhubung ke backend nyata.

## Stack
- Vite 7 + React 19 (JavaScript/JSX)
- React Router 7 (`createBrowserRouter`)
- Tailwind CSS 3 (token design system Stitch di `tailwind.config.js` + `src/styles/index.css`)
- Alias path `@` -> `src` (`vite.config.js`, `jsconfig.json`)

## Menjalankan
```bash
npm install
npm run dev      # http://localhost:5173 (host 0.0.0.0)
npm run build    # build produksi (verifikasi utama yang tersedia)
npm run preview
```
Tidak ada script lint/typecheck/test yang dikonfigurasi.

## Environment
Salin `.env.example` ke `.env`. Konfigurasi dibaca lewat `src/config/env.js` (jangan akses `import.meta.env` langsung di komponen).

| Variabel | Default | Fungsi |
|---|---|---|
| `VITE_APP_NAME` | `SantaiPOS` | Nama aplikasi |
| `VITE_APP_ENV` | `development` | Environment |
| `VITE_APP_URL` | origin browser | URL publik |
| `VITE_API_BASE_URL` | `/api` | Base URL API |
| `VITE_ENABLE_MOCK` | `true` | Mode mock |
| `VITE_DEFAULT_MERCHANT_SLUG` | `ruang-tenang` | Slug preview pelanggan |

## Struktur Penting
```
src/
  app/                 # App + providers (ToastProvider, AuthProvider)
  components/layout/   # SidebarLayout, AuthLayout, Public/Cashier/Customer layout
  components/ui/       # Komponen UI dasar (Icon, PlaceholderPage, dll.)
  config/              # env, roles, navigation
  features/
    auth/              # Login/lupa-reset sandi + AuthContext (mock)
    admin/             # Halaman platform/merchant (Stitch statis) + pages.jsx (placeholder)
    cashier/           # POS
    customer/          # Tap/menu/cart/status pesanan
    public/            # Landing + daftar
    errors/            # 403/404
  lib/                 # api wrapper, storage session, format
  routes/              # paths, guards, router (source of truth)
  styles/              # index.css (Tailwind + base)
```

## Routing & Role (source of truth: `src/routes/`)
Area dipisah berdasarkan peran:

| Area | Path | Akses | Isi |
|---|---|---|---|
| Public | `/`, `/daftar` | semua | Landing, pendaftaran |
| Auth (guest) | `/login`, `/lupa-password`, `/reset-password` | belum login | Autentikasi |
| Admin Platform (penyedia software) | `/platform/*` | `platform_admin` | Dashboard SaaS, Merchant, Subscribe (WIP), Audit Log, Pengaturan (WIP) |
| Backoffice Merchant (operasional outlet) | `/app/*` | `owner`, `manager`, `warehouse` | Pesanan, Produk (+tambah/edit), Inventory (WIP), Tampilan (WIP), Loyalty (WIP), Pengguna & Role (WIP), Report (WIP) |
| Kasir | `/pos` | `owner`, `manager`, `cashier` | POS |
| Pelanggan | `/m/:slug/*` | publik | Tap, menu, cart, status pesanan |

Redirect setelah login (`ROLE_HOME`, `src/config/roles.js`):
- `platform_admin` -> `/platform`
- `owner` / `manager` -> `/app/pesanan`
- `warehouse` -> `/app/inventory/item`
- `cashier` -> `/pos`

Guard (`src/routes/guards.jsx`): butuh auth + role yang sesuai; role/sesi tidak valid dibersihkan lalu diarahkan ke `/login` (mencegah loop/403 sesi stale). `/403` dan `*` untuk error.

## Auth (Mock)
- Implementasi: `src/features/auth/context/AuthContext.jsx`, sesi di `localStorage` key `santaipos.session` (`src/lib/storage.js`).
- Password apa saja (non-kosong), selama email cocok akun demo.
- Akun demo:
  - `admin@santaipos.id` (alias: `admin@kopiruangtenang.id`) — Admin Platform -> `/platform`
  - `owner@ruangtenang.id` — Pemilik -> `/app/pesanan`
  - `manager@ruangtenang.id` — Manajer -> `/app/pesanan`
  - `kasir@ruangtenang.id` — Kasir -> `/pos`
  - `gudang@ruangtenang.id` — Staff Gudang -> `/app/inventory/item`

## Status Implementasi UI
- **Sudah (Stitch, statis/mock data):** shell backoffice (`SidebarLayout` + nav `platformNav/appNav`), Login, Dashboard platform, Merchant, Pesanan, Produk, Form tambah/edit produk.
- **Belum/WIP:** modul `/app` selain pesanan-produk (inventory/tampilan/loyalty/pengguna-role/report), subscribe/pengaturan platform, POS, halaman pelanggan, landing/daftar (masih placeholder/sederhana), integrasi API nyata. Halaman WIP memakai komponen `Wip` di router atau `PlaceholderPage`.
- **Legacy/tidak dipakai router:** `src/features/tenant/pages.jsx`, sebagian placeholder di `src/features/admin/pages.jsx` (selain yang masih direferensikan).

## Catatan Teknis
- `src/lib/api.js` menyiapkan wrapper `fetch` (Bearer token, 401 clear session) tapi belum dipakai ke backend.
- Nav backoffice didefinisikan di `src/config/navigation.js`; path di `src/routes/paths.js` (jangan hardcode path di halaman).
- Ikon memakai `src/components/ui/Icon.jsx` (Material Symbols). UI baru ikuti token Tailwind yang sudah ada.
- Folder `dist/` adalah hasil build; jangan edit manual. Repo ini bukan git repo.
- `README.md` berisi peta route lama; acuan yang benar adalah `src/routes/`.
