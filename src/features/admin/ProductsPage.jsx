import { useState } from 'react'
import { Link } from 'react-router-dom'
import Icon from '@/components/ui/Icon'
import { paths } from '@/routes/paths'

const products = [
  { id: 'kop-001', name: 'Kopi Susu Senopati Gula Aren', sku: 'SKU-KOP-001', cat: 'Kopi Signature', price: 28000, hpp: 9500, margin: 66, status: 'Aktif Dijual', recipe: '3 Bahan Baku', channels: ['POS', 'QR MEJA'], badge: 'BEST SELLER', img: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=120&h=120&fit=crop' },
  { id: 'mbr-004', name: 'V60 Flores Bajawa Honey', sku: 'SKU-MBR-004', cat: 'Manual Brew', price: 35000, hpp: 12000, margin: 65, status: 'Aktif Dijual', recipe: '1 Biji Kopi', channels: ['POS', 'QR MEJA'], img: 'https://images.unsplash.com/photo-1551030173-122aabc4489c?w=120&h=120&fit=crop' },
  { id: 'pas-002', name: 'Croissant Butter Artisan', sku: 'SKU-PAS-002', cat: 'Pastry & Snack', price: 32000, hpp: 14500, margin: 54, status: 'Stok Kritis (4)', recipe: 'Pastry Premade', channels: ['POS', 'QR MEJA'], note: 'SISA 4 PCS', img: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=120&h=120&fit=crop' },
  { id: 'non-002', name: 'Iced Matcha Oat Latte', sku: 'SKU-NON-002', cat: 'Non-Kopi', price: 34000, hpp: 13000, margin: 61, status: 'Aktif Dijual', recipe: '2 Bahan Baku', channels: ['POS', 'QR MEJA'], badge: 'HEALTHY', img: 'https://images.unsplash.com/photo-1515823064-d6e0c04616a7?w=120&h=120&fit=crop' },
  { id: 'mak-001', name: 'Nasi Goreng Kampung Rempah', sku: 'SKU-MAK-001', cat: 'Makanan Utama', price: 42000, hpp: 18000, margin: 57, status: 'Habis Sementara', recipe: 'Stok Telur Kosong', channels: ['POS SAJA'], img: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?w=120&h=120&fit=crop' },
  { id: 'kop-008', name: 'Espresso Double Shot', sku: 'SKU-KOP-008', cat: 'Kopi Signature', price: 22000, hpp: 6000, margin: 72, status: 'Aktif Dijual', recipe: 'House Blend Beans', channels: ['POS', 'QR MEJA'], img: 'https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?w=120&h=120&fit=crop' },
  { id: 'non-005', name: 'Earl Grey Tea Blossom', sku: 'SKU-NON-005', cat: 'Non-Kopi', price: 26000, hpp: 5500, margin: 78, status: 'Aktif Dijual', recipe: 'Artisanal Tea Bag', channels: ['POS', 'QR MEJA'], img: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=120&h=120&fit=crop' },
]

const catPills = ['Semua (38)', 'Kopi Signature (14)', 'Non-Kopi (8)', 'Manual Brew (6)', 'Pastry & Snack (7)', 'Makanan Utama (3)']
const fmt = (n) => `Rp ${n.toLocaleString('id-ID')}`

export default function ProductsPage() {
  const [activeCat, setActiveCat] = useState(catPills[0])
  return (
    <div className="flex flex-col gap-space-xl">
      <div className="flex flex-col justify-between gap-space-md lg:flex-row lg:items-end">
        <div>
          <div className="flex items-center gap-space-xs text-label-md text-secondary">
            <span className="inline-block h-2 w-2 rounded-full bg-secondary" />
            <span className="uppercase tracking-wider text-primary">F&B Inventory Sync v2.4</span>
            <span className="text-on-surface-variant">• Stok Terhubung Real-time</span>
          </div>
          <h1 className="mt-space-xs text-headline-lg text-on-surface">Katalog &amp; Manajemen Produk</h1>
          <p className="mt-1 max-w-4xl text-body-md text-on-surface-variant">Kelola daftar menu minuman, makanan artisan, harga jual, margin HPP, status ketersediaan di kasir POS, dan keterkaitan resep bahan baku outlet Senopati.</p>
        </div>
        <div className="flex flex-wrap items-center gap-space-sm">
          <button type="button" className="inline-flex items-center gap-2 rounded-lg border border-outline-variant/50 bg-surface-container-lowest px-3 py-2 text-title-md text-on-surface hover:bg-surface-container-low"><Icon name="download" className="text-[18px]" />Ekspor CSV</button>
          <button type="button" className="inline-flex items-center gap-2 rounded-lg border border-outline-variant/50 bg-surface-container-lowest px-3 py-2 text-title-md text-on-surface hover:bg-surface-container-low"><Icon name="category" className="text-[18px]" />Kelola Kategori</button>
          <Link to={paths.app.productNew} className="inline-flex items-center gap-2 rounded-lg bg-primary-container px-4 py-2 text-title-md text-on-primary-container shadow-sm hover:bg-primary-fixed-dim"><Icon name="add" className="text-[18px]" />Tambah Produk Baru</Link>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-gutter-desktop sm:grid-cols-2 xl:grid-cols-4">
        {[
          { label: 'Total Menu', value: '38', unit: 'item', note: '100% tervalidasi resep', icon: 'restaurant_menu', tone: 'text-primary bg-primary-fixed/50' },
          { label: 'Kategori Aktif', value: '5', unit: 'kelompok', note: 'Kopi, Pastry, Makanan...', icon: 'category', tone: 'text-secondary bg-secondary-container/50' },
          { label: 'Tersedia / Siap Jual', value: '34', unit: 'siap saji', note: '89.5% operational rate', icon: 'check_circle', tone: 'text-secondary bg-secondary-container/50' },
          { label: 'Habis / Nonaktif', value: '4', unit: 'menu', note: 'Perlu restock bahan', icon: 'remove_shopping_cart', tone: 'text-error bg-error-container/60' },
        ].map((s) => (
          <div key={s.label} className="rounded-xl bg-surface-container-lowest p-space-lg shadow-sm">
            <div className="flex items-center justify-between"><span className="text-label-md uppercase tracking-wider text-on-surface-variant">{s.label}</span><span className={`rounded-lg p-space-xs ${s.tone}`}><Icon name={s.icon} className="text-[20px]" /></span></div>
            <div className="mt-space-md flex items-baseline gap-2"><span className="text-display-lg font-bold text-on-surface">{s.value}</span><span className="text-body-md text-on-surface-variant">{s.unit}</span></div>
            <p className="mt-1 text-label-sm text-on-surface-variant">{s.note}</p>
          </div>
        ))}
      </div>

      <div className="rounded-xl bg-surface-container-lowest p-space-lg shadow-sm">
        <div className="flex flex-col gap-space-md border-b border-outline-variant/20 pb-space-md">
          <div className="flex flex-wrap items-center justify-between gap-space-sm">
            <div className="flex flex-wrap items-center gap-space-sm">
              <div className="relative"><Icon name="search" className="absolute left-3 top-1/2 -translate-y-1/2 text-[18px] text-outline" /><input placeholder="Cari nama menu, SKU, atau bahan baku..." className="field-input w-72 pl-9" /></div>
              <select className="field-input w-auto"><option>Semua Status (38)</option><option>Aktif Dijual (34)</option><option>Stok Habis / Tipis (4)</option><option>Nonaktif / Arsip (0)</option></select>
              <select className="field-input w-auto"><option>Semua Saluran</option><option>Kasir POS Saja</option><option>Self-Order QR Meja</option></select>
            </div>
            <div className="flex rounded-lg bg-surface-container-low p-1"><button className="rounded-md bg-surface-container-lowest p-1.5 shadow-sm"><Icon name="table_rows" className="text-[18px]" /></button><button className="rounded-md p-1.5 text-on-surface-variant"><Icon name="grid_view" className="text-[18px]" /></button></div>
          </div>
          <div className="flex flex-wrap gap-2">{catPills.map((c) => <button key={c} type="button" onClick={() => setActiveCat(c)} className={`rounded-full px-3 py-1.5 text-label-md transition-colors ${activeCat === c ? 'bg-primary-container text-on-primary-container font-bold' : 'bg-surface-container-low text-on-surface-variant hover:bg-surface-container'}`}>{c}</button>)}</div>
        </div>

        <div className="mt-space-md flex items-center justify-between"><div><h3 className="text-headline-sm text-on-surface">Daftar Menu Aktif</h3><p className="text-body-sm text-on-surface-variant">Menampilkan 7 dari 38 Item</p></div><span className="text-label-sm text-secondary">Update stok otomatis dari Kartu Resep</span></div>
        <div className="mt-space-sm overflow-x-auto rounded-lg">
          <table className="w-full border-collapse text-left">
            <thead><tr className="h-10 bg-surface-container-low text-label-sm uppercase tracking-wider text-on-surface-variant">
              <th className="w-10 px-space-md"><input type="checkbox" className="h-4 w-4 rounded" /></th>
              <th className="px-space-md font-semibold">Produk &amp; Identitas</th><th className="px-space-md font-semibold">Kategori</th><th className="px-space-md font-semibold">Harga Jual &amp; Margin</th><th className="px-space-md font-semibold">Status Ketersediaan</th><th className="px-space-md font-semibold">Resep Terkait</th><th className="px-space-md font-semibold">Saluran</th><th className="px-space-md text-right font-semibold">Aksi</th>
            </tr></thead>
            <tbody className="divide-y divide-surface-container-low text-body-sm">
              {products.map((p) => {
                const critical = p.status.includes('Kritis'); const habis = p.status.includes('Habis');
                return (
                  <tr key={p.id} className={`h-[72px] transition-colors hover:bg-surface-container-low/40 ${habis ? 'bg-error-container/10' : critical ? 'bg-primary-fixed/10' : ''}`}>
                    <td className="px-space-md"><input type="checkbox" className="h-4 w-4 rounded" /></td>
                    <td className="px-space-md"><div className="flex items-center gap-space-sm">
                      <img src={p.img} alt={p.name} className="h-11 w-11 rounded-lg object-cover bg-surface-container" />
                      <div className="min-w-0"><div className="flex items-center gap-2"><span className="truncate font-semibold text-on-surface">{p.name}</span>{p.badge && <span className={`rounded px-1.5 py-0.5 text-[10px] font-bold ${p.badge === 'HEALTHY' ? 'bg-secondary-container text-secondary' : 'bg-primary-fixed text-on-primary-fixed-variant'}`}>{p.badge}</span>}{p.note && <span className="rounded bg-error-container px-1.5 py-0.5 text-[10px] font-bold text-error">{p.note}</span>}</div><span className="text-label-sm text-on-surface-variant">{p.sku}</span></div>
                    </div></td>
                    <td className="px-space-md text-on-surface-variant">{p.cat}</td>
                    <td className="px-space-md"><div className="font-semibold text-on-surface">{fmt(p.price)}</div><div className="text-label-sm text-on-surface-variant">HPP {fmt(p.hpp)} <span className="text-secondary font-semibold">({p.margin}%)</span></div></td>
                    <td className="px-space-md"><div className="flex items-center gap-2"><span className={`inline-block h-2.5 w-2.5 rounded-full ${habis ? 'bg-error' : critical ? 'bg-primary' : 'bg-secondary'}`} /><span className={habis ? 'text-error font-medium' : critical ? 'text-primary font-medium' : 'text-on-surface-variant'}>{p.status}</span></div></td>
                    <td className="px-space-md"><span className={`inline-flex items-center gap-1 ${habis ? 'text-error' : 'text-secondary'}`}><Icon name={habis ? 'warning' : 'link'} className="text-[14px]" />{p.recipe}</span></td>
                    <td className="px-space-md"><div className="flex gap-1 flex-wrap">{p.channels.map((c) => <span key={c} className={`rounded px-1.5 py-0.5 text-[10px] font-semibold ${c.includes('QR') ? 'bg-tertiary-fixed text-on-tertiary-fixed-variant' : c === 'POS SAJA' ? 'bg-surface-container-high text-on-surface-variant' : 'bg-surface-container text-on-surface-variant'}`}>{c}</span>)}</div></td>
                    <td className="px-space-md"><div className="flex items-center justify-end gap-1 text-on-surface-variant"><Link to={paths.app.productEdit(p.id)} className="rounded-lg p-1.5 hover:bg-surface-container hover:text-primary" title="Edit"><Icon name="edit" className="text-[18px]" /></Link><button className="rounded-lg p-1.5 hover:bg-surface-container"><Icon name="content_copy" className="text-[18px]" /></button><button className="rounded-lg p-1.5 hover:bg-surface-container"><Icon name="more_vert" className="text-[18px]" /></button></div></td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
        <div className="mt-space-md flex items-center justify-between text-body-sm text-on-surface-variant">
          <span>Menampilkan 1 - 7 dari 38 produk</span>
          <div className="flex items-center gap-1"><button className="rounded-lg px-2 py-1">Sebelumnya</button><span className="rounded-lg bg-primary-container px-2.5 py-1 font-semibold text-on-primary-container">1</span><button className="rounded-lg px-2 py-1 hover:bg-surface-container">2</button><button className="rounded-lg px-2 py-1 hover:bg-surface-container">3</button><span className="px-1">…</span><button className="rounded-lg px-2 py-1 hover:bg-surface-container">6</button><button className="rounded-lg px-2 py-1 hover:bg-surface-container">Selanjutnya</button></div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-gutter-desktop lg:grid-cols-3">
        {[{ icon: 'monitoring', tone: 'text-secondary bg-secondary-container/50', title: 'Rata-rata Margin Menu: 65.2%', body: 'Kopi Signature memiliki margin tertinggi ~68% per cup.' }, { icon: 'qr_code_2', tone: 'text-tertiary bg-tertiary-fixed/60', title: 'Self-Order QR Meja Aktif', body: '32 dari 38 menu terhubung ke meja 1–18; perubahan harga sinkron dalam 3 detik.' }, { icon: 'bolt', tone: 'text-primary bg-primary-fixed/60', title: 'Auto-Sold Out Trigger', body: 'Jika stok inventory utama (susu/beans) habis, status menu otomatis berubah menjadi Habis.' }].map((c) => (
          <div key={c.title} className="flex gap-space-md rounded-xl bg-surface-container-lowest p-space-lg shadow-sm"><span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${c.tone}`}><Icon name={c.icon} className="text-[20px]" /></span><div><h4 className="text-title-md text-on-surface">{c.title}</h4><p className="mt-1 text-body-sm text-on-surface-variant">{c.body}</p></div></div>
        ))}
      </div>
    </div>
  )
}
