import { formatRupiah } from '@/lib/format'

export default function LayoutCMinimalis({ theme, merchant, menu, options }) {
  const t = theme.tokens
  return (
    <div className="min-h-full" style={{ background: t.bg, color: t.text }}>
      <div className="px-5 pb-4 pt-5">
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em]" style={{ color: t.muted }}>{merchant.name}</p>
        <h1 className="mt-2 text-[28px] font-bold leading-tight tracking-tight" style={{ color: t.text }}>Menu</h1>
        {options.showCover && <p className="mt-2 text-[13px] leading-5" style={{ color: t.muted }}>{merchant.tagline}</p>}

        <div className="mt-5 flex gap-4 border-b pb-2 text-[12px] font-semibold" style={{ borderColor: t.border }}>
          {['Semua', 'Signature', 'Non-Kopi', 'Pastry'].map((c, i) => (
            <span key={c} className="pb-1" style={i === 0 ? { color: t.primary, borderBottom: `2px solid ${t.primary}` } : { color: t.muted }}>{c}</span>
          ))}
        </div>

        <div className="mt-2 divide-y" style={{ borderColor: t.border }}>
          {menu.map((item) => (
            <article key={item.id} className="flex items-start justify-between gap-4 py-4" style={{ borderColor: t.border }}>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <h2 className="text-[15px] font-semibold leading-6" style={{ color: t.text }}>{item.name}</h2>
                  {options.showBestseller && item.badge && (
                    <span className="rounded-full px-2 py-0.5 text-[9px] font-bold" style={{ background: t.surfaceAlt, color: t.primary, border: `1px solid ${t.border}` }}>{item.badge}</span>
                  )}
                </div>
                <p className="mt-1 text-[12px] leading-5" style={{ color: t.muted }}>{item.description}</p>
                <p className="mt-2 text-[14px] font-semibold" style={{ color: t.text }}>{formatRupiah(item.price)}</p>
              </div>
              <button type="button" className="mt-1 shrink-0 rounded-full px-3 py-1.5 text-[11px] font-semibold" style={{ color: t.primary, border: `1px solid ${t.primary}`, background: 'transparent' }}>+ Tambah</button>
            </article>
          ))}
        </div>
      </div>

      <div className="sticky bottom-3 mx-4 mt-2">
        <div className="flex items-center justify-between rounded-xl px-4 py-3" style={{ background: t.surface, color: t.text, border: `1px solid ${t.border}` }}>
          <span className="text-[13px] font-semibold">2 Item • {formatRupiah(63000)}</span>
          <span className="rounded-lg px-3 py-1.5 text-[12px] font-bold" style={{ background: t.primary, color: t.primaryText }}>Lihat Pesanan</span>
        </div>
      </div>
    </div>
  )
}
