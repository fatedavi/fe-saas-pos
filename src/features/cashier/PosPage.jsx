import Badge from '@/components/ui/Badge'
import Icon from '@/components/ui/Icon'

const columns = [
  { key: 'new', title: 'Baru', tone: 'primary', icon: 'fiber_new' },
  { key: 'process', title: 'Diproses', tone: 'secondary', icon: 'skillet' },
  { key: 'done', title: 'Selesai', tone: 'tertiary', icon: 'task_alt' },
]

export default function PosPage() {
  return (
    <div className="animate-fade-up">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-label-sm font-bold uppercase tracking-wider text-primary-fixed-dim">Layar kasir</p>
          <h1 className="mt-1 text-headline-lg text-inverse-on-surface">Papan pesanan</h1>
          <p className="mt-1 text-body-sm text-surface-container-highest">
            Pesanan dari meja tampil di kolom Baru dalam kurang dari 5 detik.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Badge tone="secondary" dot>
            Pesanan dari meja aktif
          </Badge>
          <button type="button" className="inline-flex h-9 items-center gap-1.5 rounded-full bg-white/10 px-3 text-label-sm transition-colors hover:bg-white/20">
            <Icon name="pause_circle" className="text-[18px]" />
            Nonaktifkan
          </button>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        {columns.map((column) => (
          <section key={column.key} className="rounded-3xl border border-white/10 bg-white/5 p-3">
            <header className="flex items-center justify-between px-1 pb-3">
              <div className="flex items-center gap-2">
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-white/10 text-inverse-on-surface">
                  <Icon name={column.icon} className="text-[19px]" />
                </span>
                <h2 className="text-headline-sm text-inverse-on-surface">{column.title}</h2>
              </div>
              <Badge tone="neutral">0</Badge>
            </header>

            <div className="flex min-h-[320px] flex-col items-center justify-center rounded-2xl border-2 border-dashed border-white/10 px-4 py-10 text-center">
              <Icon name="inbox" className="text-[30px] text-white/30" />
              <p className="mt-2 text-label-md text-inverse-on-surface">Belum ada pesanan</p>
              <p className="mt-1 text-body-sm text-[12px] text-surface-container-highest">
                Pesanan baru akan muncul otomatis di sini.
              </p>
            </div>
          </section>
        ))}
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-white/5 px-4 py-3">
        <div className="flex items-center gap-2">
          <Icon name="lightbulb" className="text-[19px] text-primary-fixed-dim" />
          <p className="text-body-sm text-surface-container-highest">
            Tip: gunakan tombol Tandai habis untuk item yang stoknya kosong.
          </p>
        </div>
        <button type="button" className="inline-flex h-9 items-center gap-1.5 rounded-full bg-primary-container px-3.5 text-label-sm font-bold text-on-primary-container transition-colors hover:bg-primary-fixed-dim">
          <Icon name="block" className="text-[18px]" />
          Tandai habis
        </button>
      </div>
    </div>
  )
}
