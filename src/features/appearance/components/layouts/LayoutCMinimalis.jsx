import { formatRupiah } from '@/lib/format'

export default function LayoutCMinimalis({ theme, merchant, menu, options }) {
  const t = theme.tokens
  return (
    <div className="min-h-full" style={{ background: t.bg, color: t.text }}>
      <div className="mx-auto w-full max-w-5xl px-5 pb-4 pt-5 md:px-8 lg:px-10">
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] md:text-[12px]" style={{ color: t.muted }}>{merchant.name}</p>
        <h1 className="mt-2 text-[28px] font-bold leading-tight tracking-tight md:text-[36px]" style={{ color: t.text }}>Menu</h1>
        {options.showCover && <p className="mt-2 max-w-2xl text-[13px] leading-5 md:text-[15px] md:leading-6" style={{ color: t.muted }}>{merchant.tagline}</p>}

        <div className="mt-5 flex gap-4 overflow-x-auto border-b pb-2 text-[12px] font-semibold md:text-[13px]" style={{ borderColor: t.border }}>
          {['Semua', 'Signature', 'Non-Kopi', 'Pastry'].map((c, i) => (
            <span key={c} className="shrink-0 pb-1" style={i === 0 ? { color: t.primary, borderBottom: `2px solid ${t.primary}` } : { color: t.muted }}>{c}</span>
          ))}
        </div>

        <div className="mt-2 grid grid-cols-[repeat(auto-fill,minmax(420px,1fr))] gap-x-10">
          {menu.map((item) => (
            <article key={item.id} className="flex items-start justify-between gap-4 border-b py-4" style={{ borderColor: t.border }}>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <h2 className="text-[15px] font-semibold leading-6 md:text-[16px]" style={{ color: t.text }}>{item.name}</h2>
                  {options.showBestseller && item.badge && (
                    <span className="rounded-full px-2 py-0.5 text-[9px] font-bold" style={{ background: t.surfaceAlt, color: t.primary, border: `1px solid ${t.border}` }}>{item.badge}</span>
                  )}
                </div>
                <p className="mt-1 text-[12px] leading-5 md:text-[13px] md:leading-6" style={{ color: t.muted }}>{item.description}</p>
                <p className="mt-2 text-[14px] font-semibold md:text-[15px]" style={{ color: t.text }}>{formatRupiah(item.price)}</p>
              </div>
              <button type="button" className="mt-1 shrink-0 rounded-full px-3 py-1.5 text-[11px] font-semibold md:px-4 md:text-[12px]" style={{ color: t.primary, border: `1px solid ${t.primary}`, background: 'transparent' }}>+ Tambah</button>
            </article>
          ))}
        </div>
      </div>

      <div className="sticky bottom-3 mx-4 mt-2 md:mx-auto md:max-w-md">
        <div className="flex items-center justify-between rounded-xl px-4 py-3" style={{ background: t.surface, color: t.text, border: `1px solid ${t.border}` }}>
          <span className="text-[13px] font-semibold">2 Item • {formatRupiah(63000)}</span>
          <span className="rounded-lg px-3 py-1.5 text-[12px] font-bold" style={{ background: t.primary, color: t.primaryText }}>Lihat Pesanan</span>
        </div>
      </div>
    </div>
  )
}
