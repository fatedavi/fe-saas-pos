import { useState } from 'react'
import Icon from '@/components/ui/Icon'

const orders = [
  { id: '#07', total: 'Rp 124.000', note: 'Kurang manis, es pisah satu cup', status: 'NEW', time: '14:25 WIB', active: true, items: '2 Item Produk' },
  { id: '#08', total: 'Rp 68.000', note: 'Biji beans Flores Bajawa, split shot espresso', status: 'NEW', time: '14:22 WIB', active: true, items: '2 Item Produk' },
  { id: '#09', total: 'Rp 215.000', note: 'Oatmilk hot latte & roti bakar tanpa mentega berlebih', status: 'NEW', time: '14:18 WIB', active: true, items: '3 Item Produk' },
  { id: '#03', total: 'Rp 156.000', note: 'Suhu susu ekstra panas, foam tipis saja', status: 'PROCESSING', time: '14:10 WIB', active: true, items: '3 Item Seduh' },
  { id: '#04', total: 'Rp 45.000', note: 'Manual brew V60 ratio 1:15 air suhu 92 C', status: 'PROCESSING', time: '14:04 WIB', active: true, items: '1 Item Seduh' },
  { id: '#05', total: 'Rp 188.000', note: 'Mocktail jangan pakai mint garnish', status: 'PROCESSING', time: '13:58 WIB', active: true, items: '3 Item Seduh' },
  { id: '#01', total: 'Rp 112.000', note: 'Selesai disajikan ke tamu oleh crew Rangga', status: 'DONE', time: '13:46 WIB', active: false, items: '2 Item' },
  { id: '#02', total: 'Rp 52.000', note: 'Tanpa sedotan plastik', status: 'DONE', time: '13:40 WIB', active: false, items: '1 Item' },
]

const cols = [
  { key: 'NEW', title: 'NEW', count: 6, icon: 'hourglass_top', accent: 'bg-primary-container/15 border-primary-container/40', badge: 'bg-primary-fixed text-on-primary-fixed-variant', iconTone: 'text-primary bg-primary-fixed/60' },
  { key: 'PROCESSING', title: 'PROCESSING', count: 7, icon: 'autorenew', accent: 'bg-secondary-container/10 border-secondary-container/50', badge: 'bg-secondary-container text-on-secondary-container', iconTone: 'text-secondary bg-secondary-container/60' },
  { key: 'DONE', title: 'DONE', count: 34, icon: 'check_circle', accent: 'bg-surface-container-low border-outline-variant/30', badge: 'bg-surface-container-highest text-on-surface-variant', iconTone: 'text-on-surface-variant bg-surface-container-high' },
]

const statusPill = { NEW: 'bg-primary-fixed text-on-primary-fixed-variant', PROCESSING: 'bg-secondary-container text-on-secondary-container', DONE: 'bg-surface-container-highest text-on-surface-variant' }

export default function OrdersPage() {
  const [view, setView] = useState('board')
  const [status, setStatus] = useState('ALL')
  const filtered = status === 'ALL' ? orders : orders.filter((o) => o.status === status)

  return (
    <div className="flex flex-col gap-space-xl">
      <div className="flex flex-col justify-between gap-space-md lg:flex-row lg:items-end">
        <div>
          <div className="flex items-center gap-space-xs">
            <Icon name="soup_kitchen" className="text-[20px] text-primary" />
            <h1 className="text-headline-lg text-on-surface">Manajemen Antrean Pesanan</h1>
            <span className="ml-2 inline-flex items-center gap-1.5 rounded-full bg-secondary-container/40 px-2.5 py-1 text-label-sm font-semibold text-secondary">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-secondary" />Live Sync POS
            </span>
          </div>
          <p className="mt-1 text-body-md text-on-surface-variant">Monitoring pesanan masuk, proses seduh, hingga selesai saji</p>
        </div>
        <div className="flex flex-wrap items-center gap-space-sm">
          <div className="flex rounded-lg bg-surface-container-low p-1">
            <button type="button" onClick={() => setView('board')} className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-label-md transition-colors ${view === 'board' ? 'bg-surface-container-lowest text-on-surface shadow-sm' : 'text-on-surface-variant'}`}><Icon name="view_kanban" className="text-[16px]" />Papan Status</button>
            <button type="button" onClick={() => setView('table')} className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-label-md transition-colors ${view === 'table' ? 'bg-surface-container-lowest text-on-surface shadow-sm' : 'text-on-surface-variant'}`}><Icon name="table_rows" className="text-[16px]" />Tampilan Tabel Alternatif</button>
          </div>
          <button type="button" className="inline-flex items-center gap-2 rounded-lg bg-primary-container px-4 py-2 text-title-md text-on-primary-container shadow-sm hover:bg-primary-fixed-dim"><Icon name="add" className="text-[18px]" />Buat Pesanan Manual</button>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-space-md text-label-md">
        <span className="text-on-surface-variant">Aktif: <strong className="text-on-surface">18</strong></span>
        <span className="h-4 w-px bg-outline-variant/50" />
        <span className="text-primary">New: <strong>6</strong></span>
        <span className="text-secondary">Proses: <strong>7</strong></span>
      </div>

      {view === 'board' ? (
        <div className="grid grid-cols-1 gap-gutter-desktop lg:grid-cols-3">
          {cols.map((col) => (
            <section key={col.key} className={`rounded-xl border p-space-md ${col.accent}`}>
              <div className="mb-space-md flex items-center justify-between">
                <div className="flex items-center gap-space-sm">
                  <span className={`flex h-8 w-8 items-center justify-center rounded-lg ${col.iconTone}`}><Icon name={col.icon} className="text-[18px]" /></span>
                  <h2 className="text-headline-sm text-on-surface">{col.title}</h2>
                </div>
                <span className={`rounded-full px-2.5 py-0.5 text-label-sm font-bold ${col.badge}`}>{col.count}</span>
              </div>
              <div className="flex flex-col gap-space-sm">
                {orders.filter((o) => o.status === col.key).slice(0, 4).map((o) => (
                  <article key={o.id} className="rounded-xl bg-surface-container-lowest p-space-md shadow-sm">
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-title-md font-bold text-on-surface">{o.id}</span>
                          <span className="inline-flex items-center gap-1 rounded-full bg-surface-container-low px-2 py-0.5 text-label-sm text-on-surface-variant"><Icon name="schedule" className="text-[12px]" />{o.time}</span>
                        </div>
                        <p className="mt-1 text-label-sm uppercase tracking-wider text-on-surface-variant">Total Tagihan</p>
                        <p className="text-title-md font-bold text-on-surface">{o.total}</p>
                      </div>
                      <button type="button" className="text-outline hover:text-primary"><Icon name="open_in_new" className="text-[16px]" /></button>
                    </div>
                    <div className="mt-space-sm flex items-start gap-2 rounded-lg bg-surface-container-low px-space-sm py-2 text-body-sm text-on-surface-variant">
                      <Icon name="sticky_note_2" className="mt-0.5 text-[14px] text-primary" />
                      <span className="line-clamp-2">&ldquo;{o.note}&rdquo;</span>
                    </div>
                    <div className="mt-space-md flex items-center justify-between">
                      <span className="text-body-sm text-on-surface-variant">{o.items}</span>
                      <button type="button" className="text-label-md font-semibold text-primary hover:underline">Detail &amp; Edit →</button>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          ))}
        </div>
      ) : (
        <div className="rounded-xl bg-surface-container-lowest p-space-lg shadow-sm">
          <div className="mb-space-md flex flex-wrap items-center justify-between gap-space-sm">
            <div className="flex flex-wrap items-center gap-space-sm">
              <select value={status} onChange={(e) => setStatus(e.target.value)} className="field-input w-auto">
                <option value="ALL">Semua Status</option>
                <option value="NEW">NEW (Antrean Baru)</option>
                <option value="PROCESSING">PROCESSING (Sedang Dibuat)</option>
                <option value="DONE">DONE (Selesai)</option>
              </select>
              <label className="flex items-center gap-2 text-body-sm text-on-surface-variant">Tanggal:<input type="date" defaultValue="2023-10-24" className="field-input w-auto" /></label>
            </div>
            <div className="flex items-center gap-space-sm text-body-sm text-on-surface-variant">
              <span>Menampilkan {filtered.length} pesanan terakhir</span>
              <button type="button" className="rounded-lg p-2 hover:bg-surface-container"><Icon name="download" className="text-[18px]" /></button>
            </div>
          </div>
          <div className="overflow-x-auto rounded-lg">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="h-9 bg-surface-container-low text-label-sm uppercase tracking-wider text-on-surface-variant">
                  {['No. Antrean', 'Total Amount', 'Note', 'Status', 'Created At', 'Is Active', 'Aksi'].map((h, i) => <th key={h} className={`px-space-md font-semibold ${i >= 5 ? 'text-center' : ''} ${i === 6 ? 'text-right' : ''}`}>{h}</th>)}
                </tr>
              </thead>
              <tbody className="divide-y divide-surface-container-low text-body-sm">
                {filtered.map((o) => (
                  <tr key={o.id} className="h-11 transition-colors hover:bg-surface-container-low/40">
                    <td className="px-space-md font-semibold text-on-surface">{o.id}</td>
                    <td className="px-space-md font-semibold text-on-surface">{o.total}</td>
                    <td className="px-space-md text-on-surface-variant">{o.note}</td>
                    <td className="px-space-md"><span className={`inline-flex rounded px-2 py-0.5 text-label-sm font-semibold ${statusPill[o.status]}`}>{o.status}</span></td>
                    <td className="px-space-md whitespace-nowrap text-on-surface-variant">{o.time}</td>
                    <td className="px-space-md text-center"><span className={`inline-block h-2.5 w-2.5 rounded-full ${o.active ? 'bg-secondary' : 'bg-outline-variant'}`} /></td>
                    <td className="px-space-md text-right"><button type="button" className={`text-label-md font-semibold ${o.status === 'DONE' ? 'text-on-surface-variant' : 'text-primary hover:underline'}`}>{o.status === 'NEW' ? 'Proses' : o.status === 'PROCESSING' ? 'Selesai' : 'Closed'}</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-space-md flex items-center justify-between text-body-sm text-on-surface-variant">
            <span>Menampilkan 1-{filtered.length} dari 47 entri</span>
            <div className="flex items-center gap-1">
              <button className="rounded-lg px-2 py-1 text-outline-variant">Sebelumnya</button>
              <span className="rounded-lg bg-primary-container px-2.5 py-1 font-semibold text-on-primary-container">1</span>
              <button className="rounded-lg px-2 py-1 hover:bg-surface-container">2</button>
              <button className="rounded-lg px-2 py-1 hover:bg-surface-container">3</button>
              <button className="rounded-lg px-2 py-1 hover:bg-surface-container">Selanjutnya</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
