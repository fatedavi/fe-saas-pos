# API Contract — Backend (Platform SaaS Manajemen Restoran F&B)

Kontrak API REST yang dibutuhkan frontend, berdasarkan view yang sudah ada.
Login/auth dan halaman custom tema (Appearance) **di luar scope** (belum dibuat).

Base URL: `VITE_API_BASE_URL` (default `/api`). Semua endpoint di bawah prefix `/api`.
Auth: Bearer token dari login (token disimpan di `localStorage` key `santaipos.session`).
Response shape standar: `{ data, message? }`. Error: `{ message | error }` + HTTP status.

## 1. Public (tanpa auth)

### GET `/merchants/{slug}`
Merchant landing page (TapPage). Response:
```json
{ "data": { "id","name","slug","address","hours","rating","reviewUrl","wifi","social": { "website","instagram","whatsapp" }, "features": { "tableOrder": bool } } }
```

### GET `/merchants/{slug}/menu`
Menu digital (MenuPage). Response:
```json
{ "data": [ { "id","name","category","price","photoUrl","available" } ] }
```

### POST `/merchants/{slug}/orders`
Buat pesanan dari meja (CartPage → OrderStatusPage). Body: `{ items: [{ productId, qty, note }], tableNumber?, note? }`.
Response: `{ "data": { "id","orderNumber","status","total","createdAt" } }`.

### GET `/orders/{orderId}`
Status pesanan pelanggan (OrderStatusPage). Response:
```json
{ "data": { "id","orderNumber","tableNumber","status","items":[...],"total","timeline":[{status,at}], "paymentInstruction" } }
```

### POST `/register`
Pendaftaran merchant baru (RegisterPage). Body: `{ name, email, password, businessName, slug? }`. Response: `{ data: { user, token } }`.

## 2. Auth (di luar scope login detail)
- POST `/auth/login` → `{ data: { user, token } }` (user: id,name,email,role,merchant?)
- POST `/auth/forgot-password`, POST `/auth/reset-password`
- GET `/me` → user saat ini.

## 3. Platform Admin (role: platform_admin)

### Dashboard
- GET `/admin/dashboard` → `{ mrr, activeMerchants, newMerchants, churn, nfcStock, merchants: [{id,name,slug,status,plan,dueDate}] }`

### Merchants
- GET `/admin/merchants?search=&status=` → list
- GET `/admin/merchants/{id}` → detail + subscription + nfc + activity
- PATCH `/admin/merchants/{id}` → status (active/trial/suspended), notes
- POST `/admin/merchants/{id}/impersonate` → token (audit logged)

### Plans
- GET/POST/PATCH/DELETE `/admin/plans` → CRUD paket & feature flags

### Subscriptions
- GET `/admin/subscriptions?status=`
- PATCH `/admin/subscriptions/{id}` → upgrade/downgrade, extend

### Invoices
- GET `/admin/invoices?status=`
- PATCH `/admin/invoices/{id}/confirm` → konfirmasi transfer manual
- POST `/admin/invoices/{id}/remind` → kirim pengingat

### NFC Stock
- GET `/admin/nfc/stock` → stok kartu/stand/stiker per merchant
- POST `/admin/nfc/assign` → penugasan kartu ke merchant

### Audit Log
- GET `/admin/audit-logs?merchantId=&from=&to=` → list

### Settings
- GET/PATCH `/admin/settings` → identitas platform, template email/WA, kebijakan

## 4. Tenant (roles: owner, manager, warehouse)

### Dashboard
- GET `/tenant/dashboard` → omzet (hari/minggu/bulan), jumlah pesanan, kasir status, top menu, low stock

### Orders
- GET `/tenant/orders?status=&from=&to=` → list
- GET `/tenant/orders/{id}` → detail item & catatan
- PATCH `/tenant/orders/{id}` → ubah status (new→processing→done)
- GET `/tenant/orders/export` → CSV

### Products
- CRUD `/tenant/categories`, `/tenant/products` (item menu, harga, foto, opsi, available)
- PATCH `/tenant/products/{id}/toggle-available`

### Inventory
- CRUD `/tenant/ingredients` (bahan, satuan)
- POST `/tenant/stock-in` (stok masuk supplier)
- POST `/tenant/stock-opname`, POST `/tenant/waste`
- GET `/tenant/low-stock`

### Reports
- GET `/tenant/reports?month=` → ringkasan tap, review, pesanan, top menu, vs bulan lalu
- GET `/tenant/reports/export` (Pro)

### Staff
- CRUD `/tenant/staff` (akun kasir, role, status)
- POST `/tenant/staff/invite` (email/WA)

### Subscription
- GET `/tenant/subscription` → paket aktif, fitur, tanggal tagih, invoice history
- POST `/tenant/subscription/change` → naik/turun paket

### Settings
- GET/PATCH `/tenant/settings` → profil, alamat, jam buka, subdomain, feature toggles, security

## 5. Cashier (roles: owner, manager, cashier)

### POS Board
- GET `/cashier/orders?status=` → pesanan dari meja per kolom (new/processing/done)
- PATCH `/cashier/orders/{id}/status` → { status }
- PATCH `/cashier/products/{id}/toggle-available` (tandai habis)

## 6. Realtime
Pesanan dari meja tampil <5 detik. Opsi: polling `/cashier/orders` setiap 3-5s, atau WebSocket/SSE channel `merchant.{id}.orders`.

## 7. Konvensi
- Pagination: `?page=&perPage=` → `{ data, meta: { total, page, perPage } }`.
- Filter/sort query params per endpoint.
- Upload foto: multipart/form-data ke endpoint yang sama (backend handle file).
- Semua timestamp ISO 8601.

## Catatan Scope
- Login flow & custom tema (Appearance) belum termasuk; akan ditambah setelah halaman tersebut dibuat.
- Mock data saat ini di `AuthContext` (MOCK_USERS) harus diganti call `/auth/login`.
