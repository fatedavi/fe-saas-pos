import { useMemo, useState } from 'react'
import Icon from '@/components/ui/Icon'

const seed = [
  { id: 1, name: 'Kopi Ruang Tenang Senopati', prefix: 'krt-senopati', cycle: 'Tahunan', status: 'Aktif', start: '2024-01-10', end: '2025-01-10', theme: 'Warm Ceramic Charcoal', active: true },
  { id: 2, name: 'Kopi Ruang Tenang Dharmawangsa', prefix: 'krt-dharmawangsa', cycle: 'Bulanan', status: 'Percobaan', start: '2024-10-01', end: '2024-10-31', theme: 'Earth Tone Terracotta', active: true },
  { id: 3, name: 'Kisah Seduh Roastery', prefix: 'kisah-seduh', cycle: 'Bulanan', status: 'Grace Period', start: '2024-09-15', end: '2024-10-15', theme: 'Minimalist Linen Light', active: true },
  { id: 4, name: 'Arunika Artisan Bakes', prefix: 'arunika-bakes', cycle: 'Tahunan', status: 'Grace Period', start: '2023-11-20', end: '2024-11-20', theme: 'Warm Ceramic Charcoal', active: false },
  { id: 5, name: 'Kala Rasa Specialty Tea', prefix: 'kala-rasa', cycle: 'Bulanan', status: 'Aktif', start: '2024-08-01', end: '2024-11-01', theme: 'Botanical Forest Sage', active: true },
]

const statusTone = { Aktif: 'bg-secondary-container/60 text-secondary', Percobaan: 'bg-primary-fixed/60 text-on-primary-fixed-variant', 'Grace Period': 'bg-error-container/70 text-error' }
const empty = { id: null, name: '', prefix: '', cycle: 'Bulanan', status: 'Aktif', start: '', end: '', theme: 'Warm Ceramic Charcoal (Default)', active: true }

export default function MerchantsPage() {
  const [rows, setRows] = useState(seed)
  const [q, setQ] = useState('')
  const [form, setForm] = useState({ ...empty, id: 1, name: seed[0].name, prefix: seed[0].prefix, cycle: seed[0].cycle, status: seed[0].status, start: seed[0].start, end: seed[0].end, theme: 'Warm Ceramic Charcoal (Default)' })

  const filtered = useMemo(() => rows.filter((r) => (r.name + r.prefix).toLowerCase().includes(q.toLowerCase())), [rows, q])
  const stats = { total: rows.length, aktif: rows.filter((r) => r.status === 'Aktif').length, trial: rows.filter((r) => r.status === 'Percobaan').length, grace: rows.filter((r) => r.status === 'Grace Period').length }

  const select = (r) => setForm({ ...r, theme: r.theme.includes('Default') ? r.theme : r.theme })
  const createNew = () => setForm({ ...empty })
  const save = (e) => {
    e.preventDefault()
    if (!form.name || !form.prefix) return
    if (form.id) setRows((rs) => rs.map((r) => (r.id === form.id ? { ...r, ...form } : r)))
    else setRows((rs) => [...rs, { ...form, id: Date.now() }])
  }

  return (
    <div className="flex flex-col gap-space-xl">
      <div className="flex flex-col justify-between gap-space-md lg:flex-row lg:items-end">
        <div>
          <div className="flex items-center gap-space-xs text-label-md uppercase tracking-widest text-primary">
            <span className="material-symbols-outlined text-[16px]">hub</span>
            <span>Tenant Hub › Multi-Outlet System</span>
          </div>
          <h1 className="mt-space-xs text-headline-lg text-on-surface">Kelola Merchant &amp; Toko</h1>
          <p className="mt-1 text-body-md text-on-surface-variant">Manajemen dan penambahan toko/cabang yang terdaftar di dalam sistem platform.</p>
        </div>
        <div className="flex items-center gap-space-sm">
          <div className="relative">
            <Icon name="search" className="absolute left-3 top-1/2 -translate-y-1/2 text-[18px] text-outline" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Cari nama atau prefix..." className="field-input w-56 pl-9" />
          </div>
          <button type="button" onClick={createNew} className="inline-flex items-center gap-space-xs rounded-lg bg-primary-container px-4 py-2 text-title-md text-on-primary-container shadow-sm transition-colors hover:bg-primary-fixed-dim">
            <Icon name="add_business" className="text-[18px]" />
            <span>Tambah Toko</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-gutter-desktop sm:grid-cols-2 xl:grid-cols-4">
        {[
          { label: 'Total Tenant', value: stats.total, note: '+3 bulan ini', icon: 'domain', tone: 'text-primary bg-primary-fixed/50' },
          { label: 'Langganan Aktif', value: stats.aktif, note: '79% dari portofolio', icon: 'verified', tone: 'text-secondary bg-secondary-container/50' },
          { label: 'Masa Percobaan', value: stats.trial, note: 'Konversi rata-rata 68%', icon: 'hourglass_top', tone: 'text-primary bg-surface-container-low' },
          { label: 'Grace Period', value: stats.grace, note: 'Butuh follow-up billing', icon: 'warning', tone: 'text-error bg-error-container/60' },
        ].map((s) => (
          <div key={s.label} className="flex flex-col justify-between rounded-xl bg-surface-container-lowest p-space-lg shadow-sm">
            <div className="flex items-center justify-between">
              <span className="text-label-md uppercase tracking-wider text-on-surface-variant">{s.label}</span>
              <span className={`rounded-lg p-space-xs ${s.tone}`}><Icon name={s.icon} className="text-[20px]" /></span>
            </div>
            <div className="mt-space-md">
              <div className="text-display-lg font-bold text-on-surface">{s.value}</div>
              <div className="mt-1 text-label-sm text-on-surface-variant">{s.note}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 items-start gap-gutter-desktop xl:grid-cols-12">
        <div className="rounded-xl bg-surface-container-lowest p-space-lg shadow-sm xl:col-span-8">
          <div className="flex items-center justify-between pb-space-md">
            <div>
              <h3 className="text-headline-sm text-on-surface">Direktori Merchant</h3>
              <p className="text-body-sm text-on-surface-variant">{filtered.length} entitas ditampilkan</p>
            </div>
            <span className="text-label-sm text-on-surface-variant">Audit metadata tersembunyi</span>
          </div>
          <div className="overflow-x-auto rounded-lg">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="h-9 bg-surface-container-low text-label-sm uppercase tracking-wider text-on-surface-variant">
                  {['name', 'prefix', 'billing_cycle', 'status', 'period_start', 'period_end', 'theme', 'isactive', 'aksi'].map((h) => (
                    <th key={h} className="px-space-md font-semibold whitespace-nowrap">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-surface-container-low text-body-sm">
                {filtered.map((r) => (
                  <tr key={r.id} className={`h-11 cursor-pointer transition-colors hover:bg-surface-container-low/40 ${form.id === r.id ? 'bg-primary-fixed/20' : ''}`} onClick={() => select(r)}>
                    <td className={`px-space-md font-medium ${r.active ? 'text-on-surface' : 'text-on-surface-variant line-through'}`}>{r.name}</td>
                    <td className="px-space-md font-mono text-[12px] text-on-surface-variant">tenant/{r.prefix}</td>
                    <td className="px-space-md text-on-surface-variant">{r.cycle}</td>
                    <td className="px-space-md"><span className={`inline-flex rounded-full px-2 py-0.5 text-label-sm font-semibold ${statusTone[r.status]}`}>{r.status}</span></td>
                    <td className="px-space-md tabular-nums text-on-surface-variant">{r.start}</td>
                    <td className="px-space-md tabular-nums text-on-surface-variant">{r.end}</td>
                    <td className="px-space-md text-on-surface-variant">{r.theme}</td>
                    <td className="px-space-md">
                      <button type="button" onClick={(e) => { e.stopPropagation(); setRows((rs) => rs.map((x) => x.id === r.id ? { ...x, active: !x.active } : x)) }} className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors ${r.active ? 'bg-secondary' : 'bg-surface-variant'}`}>
                        <span className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white transition-transform ${r.active ? 'translate-x-4' : 'translate-x-1'}`} />
                      </button>
                    </td>
                    <td className="px-space-md">
                      <button type="button" onClick={(e) => { e.stopPropagation(); select(r) }} className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-label-sm font-semibold text-primary hover:bg-primary-fixed/40">
                        <Icon name="edit" className="text-[14px]" />Edit
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-space-md flex items-center justify-between text-body-sm text-on-surface-variant">
            <span>Menampilkan {filtered.length} dari {rows.length} merchant terdaftar</span>
            <div className="flex items-center gap-1">
              <button className="rounded-lg px-2 py-1 hover:bg-surface-container">Sebelumnya</button>
              <span className="rounded-lg bg-primary-container px-2.5 py-1 font-semibold text-on-primary-container">1</span>
              <button className="rounded-lg px-2 py-1 hover:bg-surface-container">2</button>
              <button className="rounded-lg px-2 py-1 hover:bg-surface-container">Berikutnya</button>
            </div>
          </div>
        </div>

        <div className="sticky top-20 rounded-xl bg-surface-container-lowest p-space-lg shadow-sm xl:col-span-4">
          <div className="mb-space-md flex items-center justify-between">
            <div className="flex items-center gap-space-sm">
              <Icon name="edit_document" className="text-[20px] text-primary" />
              <h3 className="text-headline-sm text-on-surface">Form Merchant</h3>
            </div>
            <span className={`rounded-full px-2 py-0.5 text-label-sm font-semibold ${form.active ? 'bg-secondary-container/60 text-secondary' : 'bg-surface-container text-on-surface-variant'}`}>{form.active ? 'isactive = Aktif' : 'isactive = Nonaktif'}</span>
          </div>
          <form className="flex flex-col gap-space-md" onSubmit={save}>
            <label className="flex flex-col gap-1.5"><span className="text-title-md text-on-surface">name*</span><input className="field-input" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required /></label>
            <label className="flex flex-col gap-1.5"><span className="text-title-md text-on-surface">prefix*</span>
              <div className="flex items-center rounded-lg bg-surface-container-low"><span className="pl-3 text-body-sm text-on-surface-variant">tenant/</span><input className="h-10 w-full bg-transparent px-2 font-mono text-body-md outline-none" value={form.prefix} onChange={(e) => setForm({ ...form, prefix: e.target.value })} required /></div>
            </label>
            <div className="grid grid-cols-2 gap-space-md">
              <label className="flex flex-col gap-1.5"><span className="text-title-md text-on-surface">billing_cycle</span><select className="field-input" value={form.cycle} onChange={(e) => setForm({ ...form, cycle: e.target.value })}><option>Bulanan</option><option>Tahunan</option></select></label>
              <label className="flex flex-col gap-1.5"><span className="text-title-md text-on-surface">status</span><select className="field-input" value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}><option>Aktif</option><option>Percobaan</option><option>Grace Period</option></select></label>
            </div>
            <div className="grid grid-cols-2 gap-space-md">
              <label className="flex flex-col gap-1.5"><span className="text-title-md text-on-surface">current_period_start</span><input type="date" className="field-input" value={form.start} onChange={(e) => setForm({ ...form, start: e.target.value })} /></label>
              <label className="flex flex-col gap-1.5"><span className="text-title-md text-on-surface">current_period_end</span><input type="date" className="field-input" value={form.end} onChange={(e) => setForm({ ...form, end: e.target.value })} /></label>
            </div>
            <label className="flex flex-col gap-1.5"><span className="text-title-md text-on-surface">theme (tabel theme)</span>
              <select className="field-input" value={form.theme} onChange={(e) => setForm({ ...form, theme: e.target.value })}>
                <option>Warm Ceramic Charcoal (Default)</option><option>Earth Tone Terracotta</option><option>Minimalist Linen Light</option><option>Botanical Forest Sage</option>
              </select>
            </label>
            <div className="rounded-lg bg-surface-container-low p-space-md">
              <div className="mb-2 flex items-center gap-1.5 text-label-sm uppercase tracking-wider text-on-surface-variant"><Icon name="lock" className="text-[14px]" />Info audit (Read-Only)</div>
              <div className="grid grid-cols-2 gap-2 text-body-sm text-on-surface-variant"><span>created_at</span><span className="text-on-surface">2024-01-10 09:00</span><span>created_by</span><span className="text-on-surface">Ahmad Fauzi</span><span>updated_at</span><span className="text-on-surface">2024-10-24 10:38</span><span>updated_by</span><span className="text-on-surface">Ahmad Fauzi</span></div>
            </div>
            <div className="flex items-center gap-space-sm pt-space-xs">
              <button type="button" onClick={() => setForm((f) => ({ ...f, active: !f.active }))} className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-title-md text-error hover:bg-error-container/40">
                <Icon name="block" className="text-[18px]" />{form.active ? 'Nonaktifkan' : 'Aktifkan'}
              </button>
              <button type="submit" className="ml-auto inline-flex items-center gap-2 rounded-lg bg-primary-container px-4 py-2 text-title-md text-on-primary-container shadow-sm hover:bg-primary-fixed-dim">
                <Icon name="save" className="text-[18px]" />Simpan Merchant
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}
