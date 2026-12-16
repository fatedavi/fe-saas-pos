import { formatRupiah } from '@/lib/format'

export default function LayoutBKartuGrid({ theme, merchant, menu, options }) {
  const t = theme.tokens
  return (
    <div className="min-h-full" style={{ background: t.bg, color: t.text }}>
      <div className="px-4 pb-4 pt-4">
        {options.showCover && (
          <div className="mb-4 overflow-hidden rounded-2xl border p-4" style={{ borderColor: t.border, background: `linear-gradient(135deg, ${t.heroFrom}, ${t.heroTo})` }}>
            <p className="text-[11px] font-semibold uppercase tracking-wide" style={{ color: t.primaryText, opacity: 0.85 }}>{merchant.name}</p>
            <p className="mt-1 text-[15px] font-bold" style={{ color: t.primaryText }}>{merchant.tagline}</p>
          </div>
        )}

        <div className="mb-4 flex gap-2 overflow-x-auto pb-1">
          {['Semua', 'Signature', 'Non-Kopi', 'Pastry'].map((c, i) => (
            <span key={c} className="shrink-0 rounded-full px-3 py-1.5 text-[12px] font-semibold" style={i === 0 ? { background: t.primary, color: t.primaryText } : { background: t.surface, color: t.muted, border: `1px solid ${t.border}` }}>{c}</span>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-3">
          {menu.map((item) => (
            <article key={item.id} className="flex flex-col overflow-hidden rounded-xl border" style={{ background: t.surface, borderColor: t.border }}>
              <div className="relative aspect-square w-full overflow-hidden" style={{ background: t.surfaceAlt }}>
                {item.photoUrl ? <img src={item.photoUrl} alt={item.name} className="h-full w-full object-cover" /> : <div className="h-full w-full" style={{ background: `linear-gradient(135deg, ${t.heroTo}, ${t.surfaceAlt})` }} />}
                {options.showBestseller && item.badge && (
                  <span className="absolute left-2 top-2 rounded px-2 py-0.5 text-[9px] font-bold" style={{ background: t.primary, color: t.primaryText }}>{item.badge}</span>
                )}
              </div>
              <div className="flex flex-1 flex-col justify-between gap-2 p-2.5">
                <h2 className="line-clamp-2 text-[13px] font-semibold leading-5" style={{ color: t.text }}>{item.name}</h2>
                <div className="flex items-center justify-between gap-1">
                  <span className="text-[12px] font-semibold" style={{ color: t.text }}>{formatRupiah(item.price)}</span>
                  <span className="flex h-7 w-7 items-center justify-center rounded-full text-[16px] font-semibold" style={{ background: t.primary, color: t.primaryText }}>+</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <div className="sticky bottom-3 mx-4 mt-2">
        <div className="flex items-center justify-between rounded-xl px-4 py-3 shadow-lg" style={{ background: t.primary, color: t.primaryText }}>
          <div className="flex items-center gap-2">
            <span className="text-[16px]">🛍</span>
            <span className="text-[13px] font-semibold">2 Item • {formatRupiah(62000)}</span>
          </div>
          <span className="text-[12px] font-bold">Kirim ke Dapur →</span>
        </div>
      </div>
    </div>
  )
}
