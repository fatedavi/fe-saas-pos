import { formatRupiah } from '@/lib/format'

export default function LayoutAFotoBesar({ theme, merchant, menu, options }) {
  const t = theme.tokens
  const items = menu
  return (
    <div className="min-h-full" style={{ background: t.bg, color: t.text }}>
      <div className="mx-auto w-full max-w-5xl px-4 pb-4 pt-4 md:px-6 lg:px-8">
        {options.showCover && (
          <div className="relative overflow-hidden rounded-2xl border" style={{ borderColor: t.border }}>
            <div className="aspect-[16/9] w-full md:aspect-[21/9]" style={{ background: `linear-gradient(135deg, ${t.heroFrom}, ${t.heroTo})` }} />
            <div className="absolute inset-0 flex flex-col justify-end p-4 md:p-6" style={{ background: 'linear-gradient(to top, rgba(18,28,42,.78), rgba(18,28,42,.1))' }}>
              <span className="mb-1 inline-flex w-fit items-center gap-1 rounded px-2 py-0.5 text-[11px] font-semibold md:text-[12px]" style={{ background: t.primary, color: t.primaryText }}>Buka • 07:00 – 22:00</span>
              <p className="max-w-2xl text-[13px] leading-5 text-white/95 md:text-[15px] md:leading-6">{merchant.tagline}</p>
            </div>
          </div>
        )}

        <div className="mt-4 flex gap-2 overflow-x-auto pb-1">
          {['Semua', 'Signature', 'Non-Kopi', 'Pastry'].map((c, i) => (
            <span key={c} className="shrink-0 rounded-lg px-3 py-1.5 text-[12px] font-semibold md:text-[13px]" style={i === 0 ? { background: t.primary, color: t.primaryText } : { background: t.surface, color: t.muted, border: `1px solid ${t.border}` }}>{c}</span>
          ))}
        </div>

        <div className="mt-4 grid grid-cols-[repeat(auto-fill,minmax(280px,1fr))] gap-4">
          {items.map((item) => (
            <article key={item.id} className="overflow-hidden rounded-2xl border shadow-sm" style={{ background: t.surface, borderColor: t.border }}>
              <div className="relative aspect-[16/9] w-full overflow-hidden" style={{ background: t.surfaceAlt }}>
                {item.photoUrl ? <img src={item.photoUrl} alt={item.name} className="h-full w-full object-cover" /> : <div className="h-full w-full" style={{ background: `linear-gradient(135deg, ${t.heroTo}, ${t.surfaceAlt})` }} />}
                {options.showBestseller && item.badge && (
                  <span className="absolute left-3 top-3 rounded px-2.5 py-1 text-[10px] font-bold tracking-wide" style={{ background: t.primary, color: t.primaryText }}>{item.badge}</span>
                )}
              </div>
              <div className="p-4 md:p-5">
                <h2 className="text-[16px] font-semibold leading-6 md:text-[18px] md:leading-7" style={{ color: t.text }}>{item.name}</h2>
                <p className="mt-1 text-[13px] leading-5 md:text-[14px] md:leading-6" style={{ color: t.muted }}>{item.description}</p>
                <div className="mt-3 flex items-center justify-between border-t pt-3" style={{ borderColor: t.border }}>
                  <span className="text-[14px] font-semibold md:text-[16px]" style={{ color: t.text }}>{formatRupiah(item.price)}</span>
                  <span className="inline-flex h-9 items-center gap-1 rounded-lg px-3.5 text-[13px] font-semibold md:h-10 md:px-4" style={{ background: t.primary, color: t.primaryText }}>+ Tambah</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <div className="sticky bottom-3 mx-4 mt-2 md:mx-auto md:max-w-xl">
        <div className="flex items-center justify-between rounded-xl px-4 py-3 shadow-lg" style={{ background: t.chipActiveBg, color: t.chipActiveText }}>
          <div className="flex items-center gap-2.5">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg text-[12px] font-bold" style={{ background: t.primary, color: t.primaryText }}>2</span>
            <span className="text-[13px] font-semibold">2 Item • {formatRupiah(63000)} — Lihat Pesanan</span>
          </div>
          <span style={{ color: t.primary }}>›</span>
        </div>
      </div>
    </div>
  )
}
