# Halaman & Kebutuhan Data API (SantaiPOS Frontend)

> Sumber: `src/routes/index.jsx`, `src/routes/paths.js`, komponen `src/features/*`. `docs/api-contract.md` yang ada saat ini **stale** (pakai path/struktur lama `/admin`,`/tenant`) — dokumen ini yang jadi acuan kebutuhan UI sekarang. Auth/login mock; halaman custom tema detail belum final (sebagian WIP).

## 1. Ringkasan Jumlah Halaman
- **Total 30 route** (21 route fungsional/non-WIP + 9 route WIP placeholder).
- **18 komponen halaman distinct** + 1 komponen `Wip` (dipakai ulang 9x) + 2 error.

| # | Area | Path | Halaman (komponen) | Status |
|---|---|---|---|---|
| 1 | Public | `/` | Landing platform (`PlatformLandingPage`) | ada (statis) |
| 2 | Public | `/daftar` | Pendaftaran merchant (`RegisterPage`) | ada (mock submit) |
| 3 | Auth | `/login` | Login (`LoginPage`) | ada (mock) |
| 4 | Auth | `/lupa-password` | Lupa kata sandi (`ForgotPasswordPage`) | ada (mock) |
| 5 | Auth | `/reset-password` | Reset kata sandi (`ResetPasswordPage`) | ada (mock) |
| 6 | Pelanggan | `/m/:slug` | Tap/landing merchant (`TapPage`) | ada (mock) |
| 7 | Pelanggan | `/m/:slug/menu` | Menu digital (`MenuPage`) | ada (mock) |
| 8 | Pelanggan | `/m/:slug/cart` | Keranjang (`CartPage`) | ada (mock) |
| 9 | Pelanggan | `/m/:slug/pesanan/:orderId` | Status pesanan (`OrderStatusPage`) | placeholder |
| 10 | Platform Admin | `/platform` | Dashboard SaaS (`DashboardPage`) | ada (Stitch, statis) |
| 11 | Platform Admin | `/platform/merchants` | Kelola merchant/list+form (`MerchantsPage`) | ada (Stitch, statis) |
| 12 | Platform Admin | `/platform/merchants/:merchantId` | Detail/select merchant (reuse `MerchantsPage`) | reuse |
| 13 | Platform Admin | `/platform/subscribe` | Subscribe | WIP |
| 14 | Platform Admin | `/platform/audit-log` | Audit log (`AuditLogPage`) | placeholder |
| 15 | Platform Admin | `/platform/pengaturan` | Pengaturan platform | WIP |
| 16 | Backoffice Merchant | `/app` | Antrean pesanan (index, reuse `OrdersPage`) | reuse |
| 17 | Backoffice Merchant | `/app/pesanan` | Antrean pesanan (`OrdersPage`) | ada (Stitch, statis) |
| 18 | Backoffice Merchant | `/app/produk` | Katalog produk (`ProductsPage`) | ada (Stitch, statis) |
| 19 | Backoffice Merchant | `/app/produk/tambah` | Tambah produk (`ProductFormPage` create) | ada (Stitch, statis) |
| 20 | Backoffice Merchant | `/app/produk/:productId/edit` | Edit produk (`ProductFormPage` edit) | ada (Stitch, statis) |
| 21 | Backoffice Merchant | `/app/inventory/item` | Inventory / Item | WIP |
| 22 | Backoffice Merchant | `/app/inventory/stock-movement` | Inventory / Stock Movement | WIP |
| 23 | Backoffice Merchant | `/app/tampilan/theme` | Tampilan / Theme | WIP |
| 24 | Backoffice Merchant | `/app/tampilan/asset` | Tampilan / Asset | WIP |
| 25 | Backoffice Merchant | `/app/loyalty` | Loyalty | WIP |
| 26 | Backoffice Merchant | `/app/pengguna-role` | Pengguna dan Role | WIP |
| 27 | Backoffice Merchant | `/app/report` | Report | WIP |
| 28 | Kasir | `/pos` | POS papan pesanan (`PosPage`) | ada (kerangka) |
| 29 | Error | `/403` | Akses terbatas (`ForbiddenPage`) | ada |
| 30 | Error | `*` | Tidak ditemukan (`NotFoundPage`) | ada |

## 2. Konvensi Umum API (usulan untuk contract)
- Base URL: `/api` (`VITE_API_BASE_URL`). Auth: `Authorization: Bearer <token>`.
- Sukses: `{ "data": ..., "meta"?: { "page","perPage","total" } }`. Error: `{ "message": "..." }` + HTTP status (401 clear session, 403 forbidden, 422 validasi).
- Timestamp ISO 8601. Uang integer Rupiah. Upload gambar `multipart/form-data`.
- Pagination/filter/sort via query (`?page=&perPage=&search=&status=&date=`).
- Realtime pesanan: polling 3–5 dtk atau SSE/WebSocket (UI POS menyebut <5 detik).

## 3. Kebutuhan Data per Modul

### A. Auth & Sesi
| Endpoint | Dipakai | Request | Data respons/field |
|---|---|---|---|
| `POST /auth/login` | Login | `{ email, password }` | `user:{ id,name,email,role,merchantId?,merchantName? }`, `token` |
| `POST /auth/logout` | Logout | - | ok |
| `GET /auth/me` | bootstrap sesi | - | `user` (sama di atas) |
| `POST /auth/forgot-password` | Lupa sandi | `{ email }` | ok (kirim tautan) |
| `POST /auth/reset-password` | Reset sandi | `{ token, password, password_confirmation }` | ok |
| `POST /auth/register` | Daftar | `{ cafeName, ownerName, whatsapp, email, plan, agreeTerms }` | `merchant/user` + status onboarding |

Role: `platform_admin | owner | manager | cashier | warehouse` (menentukan redirect/home).

### B. Public / Pelanggan (`/m/:slug`)
| Endpoint | Dipakai | Data yang dibutuhkan UI |
|---|---|---|
| `GET /public/merchants/:slug` | Tap page | `name, slug, logoUrl, coverUrl, address, hours, rating, reviewUrl, links{website,instagram,whatsapp}, wifiInfo, features{tableOrderEnabled,menuEnabled}` |
| `GET /public/merchants/:slug/menu` | Menu | kategori + item: `id,name,category,categoryId,price,photoUrl,description,isAvailable,options[]` |
| `POST /public/merchants/:slug/orders` | Cart submit | body `{ tableNumber?,note?,items:[{productId,qty,note,options}] }` → `order:{id,orderNumber,status,total,createdAt}` |
| `GET /public/merchants/:slug/orders/:orderId` | Status pesanan | `orderNumber,tableNumber,status,total,items[{name,qty,price,note}],timeline[{status,at}],paymentInstruction` |

### C. Admin Platform (`/platform`, role platform_admin)
**Dashboard**
| Endpoint | Data yang dibutuhkan UI |
|---|---|
| `GET /platform/dashboard/summary` | `revenueToday, revenueDeltaPct, avgPerReceipt, ordersToday, ordersDeltaPct, ordersYesterday, merchants{total,active,trial,grace,activePct}, lowStock{total,critical,low}, lastSyncedAt` |
| `GET /platform/dashboard/low-stock?limit=` | item: `id,name,category,brand,currentStock,currentUnit,minStock,minUnit,status(critical|low)` |
| `GET /platform/dashboard/audit-logs?limit=` | item: `id,userName,userRole,outlet,action,actionType,createdAt` |

**Merchant**
| Endpoint | Data yang dibutuhkan UI |
|---|---|
| `GET /platform/merchants/summary` | `total,active,trial,grace` |
| `GET /platform/merchants?search=&page=&perPage=` | list: `id,name,prefix,billingCycle(monthly|yearly),status(active|trial|grace),periodStart,periodEnd,themeId,themeName,isActive,createdAt` |
| `GET /platform/merchants/:id` | detail + `audit{createdAt,createdBy,updatedAt,updatedBy}` |
| `POST /platform/merchants` | body `{name,prefix,billingCycle,status,periodStart,periodEnd,themeId,isActive}` |
| `PATCH /platform/merchants/:id` | update field sama |
| `PATCH /platform/merchants/:id/active` | `{ isActive }` (toggle) |
| `GET /platform/themes` | dropdown: `id,name,isDefault` |

**Subscribe / Audit Log / Pengaturan (WIP, kebutuhan minimal)**
- Subscribe: `GET/PATCH /platform/subscriptions` (merchant, paket, status, periode, tagihan) — TBD sesuai desain.
- Audit log: `GET /platform/audit-logs?actor=&action=&from=&to=&page=` (list + filter/export).
- Pengaturan: `GET/PATCH /platform/settings` (profil platform, kebijakan) — TBD.

### D. Backoffice Merchant (`/app`, role owner/manager/warehouse)
**Pesanan**
| Endpoint | Data yang dibutuhkan UI |
|---|---|
| `GET /app/orders/summary?date=` | `active,new,processing,doneToday` |
| `GET /app/orders?status=&date=&page=` | `id,queueNo,total,note,status(NEW|PROCESSING|DONE),createdAt,isActive,itemsCount,channel` |
| `GET /app/orders/:id` | detail item/options/catatan/meja |
| `POST /app/orders` | buat pesanan manual |
| `PATCH /app/orders/:id/status` | `{ status }` (alur new->processing->done) |

**Produk & Kategori**
| Endpoint | Data yang dibutuhkan UI |
|---|---|
| `GET /app/products/summary` | `total,categoryCount,availableCount,unavailableCount` |
| `GET /app/categories` | `id,name,productCount` |
| `GET /app/products?search=&categoryId=&status=&channel=&page=` | `id,name,sku,categoryId,categoryName,price,hpp,marginPct,status(active|out_of_stock|inactive),stockNote,recipeSummary,channels[pos,qr,delivery],badge,imageUrl` |
| `GET /app/products/:id` | detail penuh (lihat form) |
| `POST /app/products` | buat produk |
| `PATCH /app/products/:id` | update produk |
| `POST /app/products/:id/publish` / `PATCH .../status` | terbitkan/simpan draf |
| `POST /app/products/:id/duplicate` | duplikat |
| `DELETE /app/products/:id` | hapus/arsip |
| `GET /app/products/export` | CSV |
| `POST /app/uploads` | upload foto produk (`imageUrl`) |

**Field form produk (dari UI):** `name, categoryId, sku` (generate), `description` (max 200), `badge`, `imageUrl`, `price`, `hpp` (auto dari resep), `pb1TaxEnabled`, `recipe[{ingredientId,ingredientName,qty,unit,stockAvailable,cost}]`, `channels{pos,qr,delivery}`, `optionGroups[{name,active,options[]}]` (contoh: tingkat manis, level es).

**Modul WIP (kebutuhan diperkirakan, final saat desain ada)**
- Inventory Item: CRUD bahan `GET/POST/PATCH/DELETE /app/inventory/items` (`name,sku,unit,stock,minStock,cost`).
- Stock Movement: `GET/POST /app/inventory/movements` (`type in/out/opname/waste,qty,note,ref`).
- Tampilan/Theme: `GET /app/themes`, `GET/PATCH /app/appearance` (theme aktif, warna/logo/banner/layout) — butuh konfirmasi desain.
- Tampilan/Asset: `GET/POST/DELETE /app/assets` (gambar/logo/banner).
- Loyalty: `GET/PATCH /app/loyalty` (program, poin, reward) — TBD.
- Pengguna & Role: `GET/POST/PATCH /app/users` (nama,email,role,status) — TBD.
- Report: `GET /app/reports/summary?from=&to=` (omzet, order, top menu, metode bayar) + export — TBD.

### E. Kasir / POS (`/pos`, role owner/manager/cashier)
| Endpoint | Data yang dibutuhkan UI |
|---|---|
| `GET /pos/orders/board` | kolom `{new:[],processing:[],done:[]}` berisi `id,queueNo,total,note,status,createdAt,itemsCount` (realtime/poll) |
| `PATCH /pos/orders/:id/status` | ubah status (baru->diproses->selesai) |
| `GET /pos/settings` | `{ tableOrderEnabled }` |
| `PATCH /pos/settings` | toggle `{ tableOrderEnabled }` |
| `GET /pos/products?search=` / `PATCH /pos/products/:id/availability` | “Tandai habis” cepat |

### F. Cross-cutting
- `GET /platform/themes` / referensi kategori: untuk dropdown form.
- Upload file: `POST /uploads` (gambar produk/aset).
- Notifikasi/toast: sisi klien; notifikasi bisnis (opsional) `GET /notifications`.
- Idempotensi/konflik status order (dua kasir) perlu aturan di contract.

## 4. Catatan untuk pembuatan API contract
- Prioritaskan dulu endpoint modul yang UI-nya sudah jadi: **Auth, Platform Dashboard, Merchants, App Orders, App Products(+form), POS board, Public menu/order**.
- Endpoint WIP ditandai TBD; kontraknya difinalkan setelah desain halaman terkait ada.
- UI saat ini pakai field statis (mock); nama field di atas menormalisasi yang tampil di layar (id/sku/price/status/timestamp/dll.) agar backend bisa memetakan konsisten.
