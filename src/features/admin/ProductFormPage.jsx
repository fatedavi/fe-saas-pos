import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import Icon from '@/components/ui/Icon'
import { paths } from '@/routes/paths'

const initial = { name: 'Kopi Susu Senopati Gula Aren', category: 'Kopi Signature (House Blend)', sku: 'SKU-KOP-001', price: 28000, hpp: 9500, desc: 'Espresso double shot dari house blend Arabica Gayo, susu segar pasteurisasi, dan gula aren organik khas Cilacap.', badge: 'BESTSELLER', pb1: true, channels: { pos: true, qr: true, delivery: false } }
const badges = ['BESTSELLER', 'NEW', 'HEALTHY', 'REKOMENDASI']
const recipe = [
  { name: 'Espresso Blend Gayo Specialty', qty: '18 gram', stock: '4.2 kg (Aman)', cost: 4500 },
  { name: 'Susu Segar Pasteurisasi (Fresh Milk)', qty: '120 ml', stock: '18.5 Liter (Aman)', cost: 3200 },
  { name: 'Sirup Gula Aren Organik Cilacap', qty: '20 ml', stock: '6.8 Liter (Aman)', cost: 1800 },
]
const fmt = (n) => `Rp ${Number(n).toLocaleString('id-ID')}`

export default function ProductFormPage({ mode }) {
  const [form, setForm] = useState(initial)
  const [saving, setSaving] = useState(false)
  const margin = useMemo(() => { const p = Number(form.price) || 0; const h = Number(form.hpp) || 0; return p ? Math.round(((p - h) / p) * 1000) / 10 : 0 }, [form.price, form.hpp])
  const profit = (Number(form.price) || 0) - (Number(form.hpp) || 0)
  const save = (e) => { e.preventDefault(); setSaving(true); setTimeout(() => setSaving(false), 1200) }

  return (
    <div className="flex flex-col gap-space-lg">
      <div className="flex flex-col justify-between gap-space-md lg:flex-row lg:items-end">
        <div>
          <div className="flex items-center gap-2 text-body-sm text-on-surface-variant"><span>Admin</span><Icon name="chevron_right" className="text-[14px]" /><Link to={paths.app.products} className="hover:text-primary">Produk</Link><Icon name="chevron_right" className="text-[14px]" /><span className="text-on-surface">{mode === 'create' ? 'Tambah Menu' : 'Edit Menu'}</span></div>
          <div className="mt-2 flex flex-wrap items-center gap-space-sm">
            <h1 className="text-headline-lg text-on-surface">Tambah &amp; Edit Menu Produk</h1>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-secondary-container/40 px-2.5 py-1 text-label-sm font-semibold text-secondary"><span className="h-1.5 w-1.5 animate-pulse rounded-full bg-secondary" />Mode Sinkronisasi Aktif</span>
          </div>
          <p className="mt-1 max-w-3xl text-body-md text-on-surface-variant">Konfigurasikan informasi menu, resep bahan baku otomatis, margin harga jual, serta lihat live preview tampilan di POS/QR menu secara real-time.</p>
        </div>
        <div className="flex items-center gap-space-sm">
          <Link to={paths.app.products} className="inline-flex items-center gap-2 rounded-lg border border-outline-variant/50 bg-surface-container-lowest px-3 py-2 text-title-md text-on-surface hover:bg-surface-container-low"><Icon name="arrow_back" className="text-[18px]" />Kembali ke Katalog</Link>
          <button type="button" onClick={save} className="inline-flex items-center gap-2 rounded-lg bg-primary-container px-4 py-2 text-title-md text-on-primary-container shadow-sm hover:bg-primary-fixed-dim"><Icon name="publish" className="text-[18px]" />{saving ? 'Menyimpan...' : 'Terbitkan Menu'}</button>
        </div>
      </div>

      <div className="grid grid-cols-1 items-start gap-gutter-desktop xl:grid-cols-12">
        <form className="flex flex-col gap-gutter-desktop xl:col-span-7" onSubmit={save}>
          <section className="rounded-xl bg-surface-container-lowest p-space-lg shadow-sm">
            <div className="mb-space-md flex items-center justify-between"><h2 className="text-headline-sm text-on-surface">Informasi Utama &amp; Media Visual</h2><span className="rounded-full bg-primary-fixed/50 px-2.5 py-1 text-label-sm font-semibold text-on-primary-fixed-variant">Wajib Diisi</span></div>
            <div className="grid grid-cols-1 gap-space-md md:grid-cols-2">
              <label className="flex flex-col gap-1.5 md:col-span-2"><span className="text-title-md text-on-surface">Nama Produk Saji</span><input className="field-input" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></label>
              <label className="flex flex-col gap-1.5"><span className="text-title-md text-on-surface">Kategori Menu</span><select className="field-input" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}><option>Kopi Signature (House Blend)</option><option>Non-Kopi &amp; Teh Artisan</option><option>Manual Brew Specialty</option><option>Pastry &amp; Cemilan Hangat</option><option>Makanan Berat Nusantara</option></select></label>
              <label className="flex flex-col gap-1.5"><span className="text-title-md text-on-surface">Kode SKU / Barcode Kasir</span><div className="flex gap-2"><input className="field-input" value={form.sku} onChange={(e) => setForm({ ...form, sku: e.target.value })} /><button type="button" className="shrink-0 rounded-lg bg-surface-container px-3 text-label-md font-semibold text-on-surface-variant hover:bg-surface-container-high">Generate Otomatis</button></div></label>
              <div className="md:col-span-2"><span className="text-title-md text-on-surface">Label / Badge Promo Tampilan</span><div className="mt-2 flex flex-wrap gap-2">{badges.map((b) => <button key={b} type="button" onClick={() => setForm({ ...form, badge: b })} className={`rounded-full px-3 py-1.5 text-label-sm font-bold transition-colors ${form.badge === b ? 'bg-primary-container text-on-primary-container' : 'bg-surface-container-low text-on-surface-variant'}`}>{b}</button>)}</div></div>
              <div className="md:col-span-2"><span className="text-title-md text-on-surface">Foto Sajian Menu</span>
                <div className="mt-2 flex items-start gap-space-md rounded-lg border border-dashed border-outline-variant/60 bg-surface-container-low/40 p-space-md">
                  <img src="https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=240&h=240&fit=crop" alt="Preview" className="h-28 w-28 rounded-lg object-cover" />
                  <div className="flex flex-col gap-2"><div className="flex gap-2"><button type="button" className="rounded-lg bg-surface-container-lowest px-3 py-1.5 text-label-md font-semibold shadow-sm">Ganti Foto Sajian</button><button type="button" className="rounded-lg px-3 py-1.5 text-label-md font-semibold text-error hover:bg-error-container/30">Hapus</button></div><p className="text-body-sm text-on-surface-variant">JPG, PNG, WebP • Optimal 1080x1080 • Maks 5 MB. <span className="text-primary">Gambar tajam meningkatkan konversi pesanan meja hingga 42%.</span></p></div>
                </div>
              </div>
              <label className="flex flex-col gap-1.5 md:col-span-2"><div className="flex items-center justify-between"><span className="text-title-md text-on-surface">Deskripsi Komposisi &amp; Tasting Notes</span><span className="text-label-sm text-on-surface-variant">{form.desc.length}/200 karakter</span></div><textarea className="field-input min-h-[96px] py-2" value={form.desc} onChange={(e) => setForm({ ...form, desc: e.target.value.slice(0, 200) })} /></label>
            </div>
          </section>

          <section className="rounded-xl bg-surface-container-lowest p-space-lg shadow-sm">
            <div className="mb-space-md flex items-center justify-between"><h2 className="text-headline-sm text-on-surface">Manajemen Harga, HPP &amp; Analisis Margin</h2><span className="rounded-full bg-secondary-container/50 px-2.5 py-1 text-label-sm font-semibold text-secondary">Margin Optimal</span></div>
            <div className="grid grid-cols-1 gap-space-md md:grid-cols-2">
              <label className="flex flex-col gap-1.5"><span className="text-title-md text-on-surface">Harga Jual Konsumen (Rp)</span><input type="number" className="field-input" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} /></label>
              <label className="flex flex-col gap-1.5"><span className="text-title-md text-on-surface">Estimasi HPP Bahan (Food Cost)</span><div className="relative"><input type="number" className="field-input bg-surface-container" value={form.hpp} readOnly /><span className="absolute right-3 top-1/2 -translate-y-1/2 text-label-sm text-secondary">Otomatis Resep</span></div></label>
            </div>
            <div className="mt-space-md flex flex-col gap-space-md rounded-lg bg-surface-container-low p-space-md md:flex-row md:items-center">
              <div className="relative flex h-20 w-20 items-center justify-center rounded-full" style={{ background: `conic-gradient(#006a63 ${margin * 3.6}deg, #d9e3f6 0deg)` }}><div className="flex h-14 w-14 items-center justify-center rounded-full bg-surface-container-low text-title-md font-bold text-secondary">{Math.round(margin)}%</div></div>
              <div className="flex-1"><p className="text-label-sm uppercase tracking-wider text-on-surface-variant">Laba Kotor Bersih Per Cup</p><p className="text-headline-md font-bold text-on-surface">{fmt(profit)} <span className="ml-2 text-label-md font-semibold text-secondary">Margin {margin}%</span></p><p className="mt-1 text-body-sm text-secondary">Status Margin: Sangat Sehat (Target F&amp;B &gt; 60%)</p></div>
              <label className="flex items-center gap-3 rounded-lg bg-surface-container-lowest px-space-md py-space-sm"><div><p className="text-title-md text-on-surface">Pajak Restoran (PB1 10%)</p><p className="text-body-sm text-on-surface-variant">Dikenakan saat checkout kasir/QR</p></div><button type="button" onClick={() => setForm({ ...form, pb1: !form.pb1 })} className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${form.pb1 ? 'bg-secondary' : 'bg-surface-variant'}`}><span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${form.pb1 ? 'translate-x-6' : 'translate-x-1'}`} /></button></label>
            </div>
          </section>

          <section className="rounded-xl bg-surface-container-lowest p-space-lg shadow-sm">
            <div className="mb-space-md flex items-start justify-between gap-space-sm"><div><h2 className="text-headline-sm text-on-surface">Integrasi Resep Bahan Baku (BOM)</h2><p className="text-body-sm text-on-surface-variant">Stok inventory berkurang otomatis saat menu lunas.</p></div><button type="button" className="inline-flex items-center gap-1.5 rounded-lg bg-surface-container px-3 py-2 text-label-md font-semibold text-on-surface hover:bg-surface-container-high"><Icon name="add" className="text-[16px]" />Tambah Bahan Baku</button></div>
            <div className="overflow-x-auto rounded-lg"><table className="w-full border-collapse text-left"><thead><tr className="h-9 bg-surface-container-low text-label-sm uppercase tracking-wider text-on-surface-variant"><th className="px-space-md font-semibold">Nama Bahan Baku</th><th className="px-space-md font-semibold">Kuantitas Resep</th><th className="px-space-md font-semibold">Sisa Stok Gudang</th><th className="px-space-md font-semibold">Estimasi Biaya</th><th className="px-space-md text-right font-semibold">Aksi</th></tr></thead>
              <tbody className="divide-y divide-surface-container-low text-body-sm">{recipe.map((r) => (<tr key={r.name} className="h-11"><td className="px-space-md font-medium text-on-surface">{r.name}</td><td className="px-space-md text-on-surface-variant">{r.qty}</td><td className="px-space-md"><span className="inline-flex items-center gap-1 text-secondary"><span className="h-1.5 w-1.5 rounded-full bg-secondary" />{r.stock}</span></td><td className="px-space-md text-on-surface-variant">{fmt(r.cost)}</td><td className="px-space-md text-right"><button type="button" className="rounded-lg p-1 text-outline hover:bg-error-container/30 hover:text-error"><Icon name="delete" className="text-[18px]" /></button></td></tr>))}</tbody>
            </table></div>
            <div className="mt-space-md flex items-start gap-2 rounded-lg bg-secondary-container/20 px-space-md py-space-sm text-body-sm text-secondary"><Icon name="info" className="mt-0.5 text-[16px]" /><span>Setiap transaksi lunas melalui POS/QR meja akan memotong ke-3 bahan baku ini secara instan.</span></div>
          </section>

          <section className="rounded-xl bg-surface-container-lowest p-space-lg shadow-sm">
            <h2 className="mb-space-md text-headline-sm text-on-surface">Saluran Penjualan &amp; Kustomisasi Tamu</h2>
            <div className="grid grid-cols-1 gap-space-lg md:grid-cols-2">
              <div><p className="mb-2 text-title-md text-on-surface">Ketersediaan Saluran Penjualan</p>
                {[{ k: 'pos', label: 'Kasir POS', desc: 'Mesin kasir outlet' }, { k: 'qr', label: 'QR Meja', desc: 'Self-order tamu' }, { k: 'delivery', label: 'Delivery Ojol', desc: 'GrabFood/GoFood' }].map((c) => (
                  <label key={c.k} className="flex items-center justify-between border-b border-outline-variant/15 py-2 last:border-0"><div><p className="text-body-md font-medium text-on-surface">{c.label}</p><p className="text-body-sm text-on-surface-variant">{c.desc}</p></div><input type="checkbox" checked={form.channels[c.k]} onChange={(e) => setForm({ ...form, channels: { ...form.channels, [c.k]: e.target.checked } })} className="h-4 w-4 accent-secondary" /></label>
                ))}
              </div>
              <div className="flex flex-col gap-space-md">
                <div><div className="mb-2 flex items-center justify-between"><p className="text-title-md text-on-surface">Opsi Kemanisan (Sweetness)</p><span className="rounded-full bg-secondary-container/50 px-2 py-0.5 text-label-sm font-semibold text-secondary">Aktif</span></div><div className="flex flex-wrap gap-2">{['Normal (100%)', 'Less Sweet (50%)', 'No Sugar (0%)'].map((o) => <span key={o} className="rounded-lg bg-surface-container-low px-3 py-1.5 text-body-sm text-on-surface-variant">{o}</span>)}</div></div>
                <div><div className="mb-2 flex items-center justify-between"><p className="text-title-md text-on-surface">Opsi Es (Ice Level)</p><span className="rounded-full bg-secondary-container/50 px-2 py-0.5 text-label-sm font-semibold text-secondary">Aktif</span></div><div className="flex flex-wrap gap-2">{['Normal Ice', 'Less Ice', 'Hot / Panas'].map((o) => <span key={o} className="rounded-lg bg-surface-container-low px-3 py-1.5 text-body-sm text-on-surface-variant">{o}</span>)}</div></div>
              </div>
            </div>
          </section>
        </form>

        <div className="xl:col-span-5">
          <div className="sticky top-20 rounded-xl bg-surface-container-lowest p-space-lg shadow-sm">
            <div className="mb-space-md flex items-center justify-between"><div className="flex items-center gap-2"><span className="h-2 w-2 animate-pulse rounded-full bg-secondary" /><h2 className="text-headline-sm text-on-surface">Live Preview Pelanggan</h2></div><span className="text-label-sm text-on-surface-variant">390 x 844 px</span></div>
            <div className="mb-space-md flex rounded-lg bg-surface-container-low p-1 text-label-md"><button className="flex-1 rounded-md bg-surface-container-lowest py-1.5 font-semibold text-on-surface shadow-sm">QR Menu Meja</button><button className="flex-1 rounded-md py-1.5 text-on-surface-variant">Kasir POS Tablet</button></div>
            <div className="mx-auto max-w-[340px] rounded-[2.5rem] border-[6px] border-on-background bg-surface p-3 shadow-strong">
              <div className="flex items-center justify-between px-2 pb-2 text-[10px] font-semibold text-on-surface-variant"><span>09:41</span><div className="flex gap-1"><Icon name="signal_cellular_alt" className="text-[12px]" /><Icon name="wifi" className="text-[12px]" /><Icon name="battery_full" className="text-[12px]" /></div></div>
              <div className="overflow-hidden rounded-[1.8rem] bg-surface-container-lowest">
                <div className="flex items-center justify-between bg-surface-container-low px-4 py-3"><div><p className="text-[10px] uppercase tracking-wider text-on-surface-variant">Kopi Ruang Tenang</p><p className="text-body-sm font-bold text-on-surface">Meja No. 08 • Dine-in</p></div><span className="flex h-7 w-7 items-center justify-center rounded-full bg-surface-container-lowest"><Icon name="close" className="text-[14px]" /></span></div>
                <div className="relative"><img src="https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=700&h=500&fit=crop" alt="Menu" className="h-44 w-full object-cover" /><span className="absolute left-3 top-3 rounded-full bg-primary-container px-2 py-0.5 text-[10px] font-bold text-on-primary-container">{form.badge}</span><span className="absolute bottom-3 right-3 rounded-full bg-on-background/70 px-2 py-0.5 text-[10px] text-white">100% Arabica</span></div>
                <div className="p-4">
                  <h3 className="text-headline-sm text-on-surface">{form.name || 'Nama Produk'}</h3>
                  <p className="mt-1 line-clamp-3 text-body-sm text-on-surface-variant">{form.desc}</p>
                  <div className="mt-3 flex items-baseline gap-2"><span className="text-headline-md font-bold text-primary">{fmt(form.price)}</span><span className="text-label-sm text-on-surface-variant">+ PB1 10%</span></div>
                  <div className="mt-4"><p className="text-label-sm font-bold uppercase tracking-wider text-on-surface-variant">Tingkat Manis <span className="font-normal">/ Pilih 1</span></p><div className="mt-2 flex gap-2">{['Normal', 'Less 50%', '0%'].map((o, i) => <span key={o} className={`rounded-full px-2.5 py-1 text-[10px] font-semibold ${i === 0 ? 'bg-primary-container text-on-primary-container' : 'bg-surface-container text-on-surface-variant'}`}>{o}</span>)}</div></div>
                  <div className="mt-3"><p className="text-label-sm font-bold uppercase tracking-wider text-on-surface-variant">Penyajian Es <span className="font-normal">/ Pilih 1</span></p><div className="mt-2 flex gap-2">{['Dingin (Ice)', 'Panas (Hot)'].map((o, i) => <span key={o} className={`rounded-full px-2.5 py-1 text-[10px] font-semibold ${i === 0 ? 'bg-primary-container text-on-primary-container' : 'bg-surface-container text-on-surface-variant'}`}>{o}</span>)}</div></div>
                  <button type="button" className="mt-4 flex w-full items-center justify-between rounded-xl bg-primary-container px-4 py-3 text-title-md font-bold text-on-primary-container"><span>Tambah Pesanan</span><span>{fmt(form.price)}</span></button>
                </div>
              </div>
            </div>
            <p className="mt-space-md flex items-start gap-2 rounded-lg bg-surface-container-low px-space-md py-space-sm text-body-sm text-on-surface-variant"><Icon name="sync" className="mt-0.5 text-[16px] text-secondary" />Perubahan pada formulir tersinkron otomatis ke QR Meja dalam 3 detik.</p>
            <div className="mt-space-md flex gap-space-sm"><button type="button" className="flex-1 rounded-lg border border-outline-variant/50 px-4 py-2.5 text-title-md text-on-surface hover:bg-surface-container-low">Simpan Draf</button><button type="button" onClick={save} className="flex-1 rounded-lg bg-primary-container px-4 py-2.5 text-title-md font-semibold text-on-primary-container shadow-sm hover:bg-primary-fixed-dim">{saving ? 'Tersimpan di QR!' : 'Simpan & Publikasikan'}</button></div>
          </div>
        </div>
      </div>
    </div>
  )
}
