import Icon from '@/components/ui/Icon'

const kpis = [
  { label: 'Total Pendapatan Hari Ini', value: 'Rp 8.450.000', delta: '+8.6%', note: 'Rata-rata: Rp 45.923 / nota', icon: 'payments', iconTone: 'text-primary bg-primary-fixed/60', deltaTone: 'text-secondary' },
  { label: 'Pesanan Hari Ini', value: '184 pesanan', delta: '+14.2%', note: 'vs kemarin (161)', icon: 'local_cafe', iconTone: 'text-secondary bg-secondary-container/50', deltaTone: 'text-secondary' },
  { label: 'Distribusi Mitra', value: '53 tenant', delta: '79.2% aktif', note: '42 aktif · 8 percobaan · 3 grace', icon: 'storefront', iconTone: 'text-primary bg-surface-container-low', deltaTone: 'text-primary' },
  { label: 'Stok Perlu Perhatian', value: '4 item', delta: 'Restock', note: '2 kritis · 2 menipis', icon: 'warning', iconTone: 'text-error bg-error-container/60', deltaTone: 'text-error' },
]

const lowStock = [
  { name: 'Susu Fresh Milk Pasteurisasi 1L', meta: 'Dairy • Greenfields', current: '4 Kotak', min: '24 Kotak', status: 'Stok Kritis', tone: 'bg-error-container text-on-error-container', valueTone: 'text-error' },
  { name: 'Biji Kopi Arabica Gayo 1kg', meta: 'Beans • Specialty', current: '2 Bag', min: '10 Bag', status: 'Stok Kritis', tone: 'bg-error-container text-on-error-container', valueTone: 'text-error' },
  { name: 'Sirup Karamel Monin 700ml', meta: 'Syrup • Monin', current: '3 Botol', min: '6 Botol', status: 'Menipis', tone: 'bg-primary-fixed text-on-primary-fixed-variant', valueTone: 'text-primary' },
  { name: 'Gula Aren Cair Organik 1L', meta: 'Pemanis • Lokal', current: '5 Botol', min: '12 Botol', status: 'Menipis', tone: 'bg-primary-fixed text-on-primary-fixed-variant', valueTone: 'text-primary' },
]

const audit = [
  { user: 'Dimas Prasetyo', role: 'Kasir', outlet: 'Senopati', outletTone: 'text-secondary', action: 'Buat Pesanan #184', actionTone: 'bg-secondary/10 text-secondary', time: '24 Okt, 10:44 WIB' },
  { user: 'Ahmad Fauzi', role: 'Super Admin', outlet: 'Backoffice HQ', outletTone: 'text-primary', action: 'Update Katalog Menu', actionTone: 'bg-primary-fixed text-on-primary-fixed-variant', time: '24 Okt, 10:38 WIB' },
  { user: 'Siti Rahma', role: 'Barista', outlet: 'Kemang', outletTone: 'text-secondary', action: 'Sesuaikan Stok (-2L)', actionTone: 'bg-surface-container-highest text-on-surface-variant', time: '24 Okt, 10:25 WIB' },
  { user: 'Budi Santoso', role: 'Supervisor', outlet: 'Bintaro', outletTone: 'text-secondary', action: 'Void Pesanan #179', actionTone: 'bg-error-container text-on-error-container', time: '24 Okt, 10:12 WIB' },
  { user: 'System Cron', role: 'Sistem Otomatis', outlet: 'Billing System', outletTone: 'text-outline-variant', action: 'Perpanjang Langganan', actionTone: 'bg-secondary/10 text-secondary', time: '24 Okt, 10:00 WIB' },
]

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-space-xl">
      <div className="flex flex-col justify-between gap-space-md md:flex-row md:items-end">
        <div>
          <div className="flex items-center gap-space-xs text-label-md uppercase tracking-wider text-primary">
            <Icon name="monitoring" className="text-[16px]" />
            <span>Ikhtisar Operasional SaaS</span>
          </div>
          <h2 className="mt-space-xs text-headline-lg text-on-surface">Performa Bisnis &amp; Status Merchant</h2>
        </div>
        <div className="flex items-center gap-space-sm self-start md:self-auto">
          <div className="flex items-center gap-space-xs rounded-lg bg-surface-container-low px-space-md py-space-xs text-label-sm text-on-surface-variant shadow-sm">
            <Icon name="sync" className="text-[16px] text-secondary" />
            <span>Sinkronisasi Otomatis: 10:45 WIB</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-gutter-desktop md:grid-cols-2 xl:grid-cols-4">
        {kpis.map((kpi) => (
          <div key={kpi.label} className="group relative flex flex-col justify-between overflow-hidden rounded-xl bg-surface-container-lowest p-space-lg shadow-sm">
            <div className="flex items-start justify-between">
              <span className="text-label-md uppercase tracking-wider text-on-surface-variant">{kpi.label}</span>
              <span className={`flex items-center justify-center rounded-lg p-space-xs ${kpi.iconTone}`}>
                <Icon name={kpi.icon} className="text-[20px]" />
              </span>
            </div>
            <div className="my-space-md">
              <div className="text-headline-lg font-bold tracking-tight text-on-surface">{kpi.value}</div>
              <div className={`mt-2 flex items-center gap-1 text-label-md ${kpi.deltaTone}`}>
                <Icon name={kpi.delta === 'Restock' ? 'priority_high' : 'trending_up'} className="text-[16px]" />
                <span>{kpi.delta}</span>
                <span className="ml-1 text-body-sm text-on-surface-variant">{kpi.note}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 items-start gap-gutter-desktop lg:grid-cols-12">
        <div className="flex flex-col rounded-xl bg-surface-container-lowest p-space-lg shadow-sm lg:col-span-6">
          <div className="flex items-center justify-between pb-space-md">
            <div className="flex items-center gap-space-sm">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-error-container/60 text-error">
                <Icon name="warning" className="text-[20px]" />
              </div>
              <div>
                <h3 className="text-headline-sm leading-tight text-on-surface">Peringatan Stok Rendah</h3>
                <p className="text-body-sm text-on-surface-variant">Item bahan baku di bawah batas stok minimum</p>
              </div>
            </div>
            <span className="rounded-full bg-error-container px-2.5 py-1 text-label-sm font-bold text-on-error-container">4 Item Perlu Restock</span>
          </div>
          <div className="overflow-x-auto rounded-lg">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="h-9 bg-surface-container-low text-label-sm uppercase tracking-wider text-on-surface-variant">
                  <th className="px-space-md font-semibold">Nama Item</th>
                  <th className="px-space-md text-right font-semibold">Current Stock</th>
                  <th className="px-space-md text-right font-semibold">Min Stock</th>
                  <th className="px-space-md text-center font-semibold">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-surface-container-low text-body-md">
                {lowStock.map((row) => (
                  <tr key={row.name} className="h-11 transition-colors hover:bg-surface-container-low/40">
                    <td className="px-space-md font-medium text-on-surface">
                      <div className="flex flex-col">
                        <span>{row.name}</span>
                        <span className="text-label-sm text-on-surface-variant/70">{row.meta}</span>
                      </div>
                    </td>
                    <td className={`px-space-md text-right font-semibold ${row.valueTone}`}>{row.current}</td>
                    <td className="px-space-md text-right text-on-surface-variant">{row.min}</td>
                    <td className="px-space-md text-center">
                      <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-label-sm font-semibold ${row.tone}`}>{row.status}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="flex flex-col rounded-xl bg-surface-container-lowest p-space-lg shadow-sm lg:col-span-6">
          <div className="flex items-center justify-between pb-space-md">
            <div className="flex items-center gap-space-sm">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-surface-container-low text-secondary">
                <Icon name="history_edu" className="text-[20px]" />
              </div>
              <div>
                <h3 className="text-headline-sm leading-tight text-on-surface">Log Audit Sistem</h3>
                <p className="text-body-sm text-on-surface-variant">5 aktivitas terkini di seluruh merchant</p>
              </div>
            </div>
            <span className="flex items-center gap-1 text-label-sm font-semibold text-secondary">
              <span className="h-2 w-2 animate-pulse rounded-full bg-secondary" />
              Live Feed
            </span>
          </div>
          <div className="overflow-x-auto rounded-lg">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="h-9 bg-surface-container-low text-label-sm uppercase tracking-wider text-on-surface-variant">
                  <th className="px-space-md py-2 font-semibold">Petugas</th>
                  <th className="px-space-md py-2 font-semibold">Outlet</th>
                  <th className="px-space-md py-2 font-semibold">Aktivitas</th>
                  <th className="px-space-md py-2 text-right font-semibold">Waktu</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-surface-container-low text-body-sm">
                {audit.map((row) => (
                  <tr key={row.time + row.user} className="h-11 transition-colors hover:bg-surface-container-low/40">
                    <td className="px-space-md py-2">
                      <div className="flex flex-col">
                        <span className="font-semibold leading-tight text-on-surface">{row.user}</span>
                        <span className="text-label-sm text-on-surface-variant/70">{row.role}</span>
                      </div>
                    </td>
                    <td className="px-space-md py-2 text-on-surface-variant">
                      <span className="inline-flex items-center gap-1">
                        <Icon name={row.outlet === 'Billing System' ? 'cloud_sync' : row.outlet === 'Backoffice HQ' ? 'domain' : 'store'} className={`text-[14px] ${row.outletTone}`} />
                        {row.outlet}
                      </span>
                    </td>
                    <td className="px-space-md py-2">
                      <span className={`inline-flex items-center rounded px-2 py-0.5 text-label-sm font-medium ${row.actionTone}`}>{row.action}</span>
                    </td>
                    <td className="whitespace-nowrap px-space-md py-2 text-right font-medium text-on-surface-variant">{row.time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}
