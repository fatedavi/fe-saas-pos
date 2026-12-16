import { useEffect, useMemo, useState } from 'react'
import Icon from '@/components/ui/Icon'
import { api } from '@/lib/api'
import MenuThemeRenderer, { DEFAULT_MENU, DEFAULT_MERCHANT } from '../components/MenuThemeRenderer'
import { APPEARANCE_COMBINATIONS, buildAppearancePayload, resolveAppearanceConfig } from '../themes/catalog'
import { MENU_LAYOUTS } from '../themes/layouts'
import { THEME_PRESETS } from '../themes/presets'
import { paths } from '@/routes/paths'

const initial = resolveAppearanceConfig({ layout: 'layout-a', theme: 'warm-amber' })

export default function ThemeSettingPage() {
  const [layout, setLayout] = useState(initial.layout)
  const [theme, setTheme] = useState(initial.theme)
  const [options, setOptions] = useState({ showCover: true, showBestseller: true, darkAuto: false })
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [activeConfig, setActiveConfig] = useState(initial)

  const config = useMemo(() => resolveAppearanceConfig({ layout, theme }), [layout, theme])
  const previewPath = useMemo(() => paths.preview.theme(layout, theme), [layout, theme])

  useEffect(() => {
    let alive = true
    api.get('/app/appearance')
      .then((res) => {
        if (!alive) return
        const payload = res?.data ?? res
        const resolved = resolveAppearanceConfig(payload)
        setLayout(resolved.layout)
        setTheme(resolved.theme)
        setActiveConfig(resolved)
        setOptions((o) => ({
          ...o,
          showCover: payload?.showCover ?? payload?.show_cover ?? o.showCover,
          showBestseller: payload?.showBestseller ?? payload?.show_bestseller ?? o.showBestseller,
          darkAuto: payload?.darkAuto ?? payload?.dark_auto ?? o.darkAuto,
        }))
      })
      .catch(() => { /* gunakan default bila API belum siap */ })
    return () => { alive = false }
  }, [])

  async function save() {
    setSaving(true)
    setMessage('')
    setError('')
    const payload = { ...buildAppearancePayload({ layout, theme }), ...options }
    try {
      const res = await api.patch('/app/appearance', payload)
      const resolved = resolveAppearanceConfig(res?.data ?? res ?? payload)
      setActiveConfig(resolved)
      setMessage(res?.message || 'Tema berhasil disimpan & diterapkan.')
    } catch (err) {
      // fallback local apply when backend belum tersedia
      setActiveConfig(resolveAppearanceConfig(payload))
      setError(err?.message ? `Belum tersimpan ke server (${err.message}). Preview tetap aktif.` : 'Belum tersimpan ke server. Preview tetap aktif.')
    } finally {
      setSaving(false)
    }
  }

  function resetDefault() {
    setLayout('layout-a')
    setTheme('warm-amber')
    setOptions({ showCover: true, showBestseller: true, darkAuto: false })
    setMessage('Pengaturan dikembalikan ke default (belum disimpan).')
    setError('')
  }

  return (
    <div className="animate-fade-up">
      <div className="mb-space-lg flex flex-wrap items-end justify-between gap-space-md">
        <div>
          <div className="flex items-center gap-2 text-body-sm text-on-surface-variant"><span>Admin</span><Icon name="chevron_right" className="text-[14px]" /><span className="text-on-surface">Tampilan</span></div>
          <h1 className="mt-1 text-headline-lg text-on-surface">Pengaturan Tema &amp; Layout</h1>
          <p className="mt-1 text-body-md text-on-surface-variant">Kustomisasi nuansa tampilan QR Menu dan Landing NFC. Pilihan disimpan ke backend dan dipakai menu pelanggan.</p>
        </div>
        <div className="flex items-center gap-space-sm">
          <button type="button" onClick={resetDefault} className="inline-flex items-center gap-2 rounded-lg border border-outline-variant/50 bg-surface-container-lowest px-4 py-2.5 text-title-md text-on-surface hover:bg-surface-container-low"><Icon name="restart_alt" className="text-[18px]" />Reset Default</button>
          <button type="button" onClick={save} disabled={saving} className="inline-flex items-center gap-2 rounded-lg bg-primary-container px-4 py-2.5 text-title-md font-semibold text-on-primary-container shadow-sm hover:bg-primary-fixed-dim disabled:opacity-60"><Icon name="check_circle" className="text-[18px]" />{saving ? 'Menyimpan...' : 'Simpan & Terapkan Tema'}</button>
        </div>
      </div>

      {(message || error) && (
        <div className={`mb-space-md rounded-lg px-4 py-3 text-body-sm ${error ? 'bg-error-container/40 text-on-error-container' : 'bg-secondary-container/40 text-on-secondary-container'}`}>{error || message}</div>
      )}

      <div className="grid gap-space-xl xl:grid-cols-12">
        <div className="space-y-space-lg xl:col-span-8">
          <section className="rounded-xl bg-surface-container-lowest p-space-xl shadow-soft">
            <p className="mb-4 text-body-sm text-on-surface-variant"><span className="mr-2 font-semibold text-on-surface">1. Pilih Tata Letak (Layout Menu QR)</span>Tentukan bagaimana daftar menu ditampilkan di ponsel pelanggan.</p>
            <div className="grid gap-space-md md:grid-cols-3">
              {MENU_LAYOUTS.map((l) => {
                const active = l.slug === layout
                return (
                  <button key={l.slug} type="button" onClick={() => setLayout(l.slug)} className={`rounded-xl border-2 p-4 text-left transition-colors ${active ? 'border-primary-container bg-primary-fixed/10' : 'border-outline-variant/30 bg-surface-container-low/30 hover:border-outline-variant'}`}>
                    <div className="mb-3 flex items-center justify-between">
                      <span className="text-label-sm font-bold uppercase tracking-wider text-primary">{l.name}</span>
                      <span className={`flex h-5 w-5 items-center justify-center rounded-full border-2 ${active ? 'border-primary bg-primary' : 'border-outline-variant'}`}>{active && <span className="h-2 w-2 rounded-full bg-white" />}</span>
                    </div>
                    <p className="text-title-md font-semibold text-on-surface">{l.label}</p>
                    <p className="mt-1 text-body-sm text-on-surface-variant">{l.description}</p>
                  </button>
                )
              })}
            </div>
          </section>

          <section className="rounded-xl bg-surface-container-lowest p-space-xl shadow-soft">
            <p className="mb-4 text-body-sm text-on-surface-variant"><span className="mr-2 font-semibold text-on-surface">2. Pilih Nuansa Warna (10 Tema Terkurasi)</span>Palet warna artisan untuk kenyamanan pelanggan.</p>
            <div className="grid grid-cols-2 gap-space-md sm:grid-cols-3 lg:grid-cols-5">
              {THEME_PRESETS.map((t) => {
                const active = t.slug === theme
                return (
                  <button key={t.slug} type="button" onClick={() => setTheme(t.slug)} className={`rounded-xl border-2 p-3 text-left transition-colors ${active ? 'border-primary-container bg-primary-fixed/10' : 'border-outline-variant/20 hover:border-outline-variant'}`}>
                    <div className="mb-2 flex -space-x-1">
                      {[t.tokens.primary, t.tokens.secondary, t.tokens.bg].map((c, i) => <span key={i} className="h-6 w-6 rounded-full border-2 border-white" style={{ background: c }} />)}
                    </div>
                    <p className="text-label-md font-semibold text-on-surface">{t.name}</p>
                    <p className="text-[11px] text-on-surface-variant">{active ? 'Aktif' : 'Pilih'}</p>
                  </button>
                )
              })}
            </div>
          </section>

          <section className="rounded-xl bg-surface-container-lowest p-space-xl shadow-soft">
            <p className="mb-4 text-body-sm text-on-surface-variant"><span className="mr-2 font-semibold text-on-surface">3. Opsi Tambahan Tampilan</span>Sesuaikan elemen visual tambahan pada halaman menu pelanggan.</p>
            <div className="space-y-3">
              {[
                ['showCover', 'Tampilkan Foto Sampul Kafe', 'Menampilkan foto suasana/interior di bagian atas menu.'],
                ['showBestseller', 'Tampilkan Badge Bestseller', 'Menandai menu favorit pelanggan dengan label khusus.'],
                ['darkAuto', 'Mode Gelap Otomatis (Malam)', 'Otomatis beralih ke nuansa gelap mulai pukul 18:00 WIB.'],
              ].map(([key, label, desc]) => (
                <label key={key} className="flex items-center justify-between gap-4 rounded-lg bg-surface-container-low/40 px-4 py-3">
                  <div><p className="text-title-md text-on-surface">{label}</p><p className="text-body-sm text-on-surface-variant">{desc}</p></div>
                  <input type="checkbox" checked={!!options[key]} onChange={(e) => setOptions((o) => ({ ...o, [key]: e.target.checked }))} className="h-5 w-5 accent-[#f2a93b]" />
                </label>
              ))}
            </div>
          </section>

          <section className="rounded-xl bg-surface-container-lowest p-space-xl shadow-soft">
            <p className="mb-3 text-body-sm text-on-surface-variant"><span className="mr-2 font-semibold text-on-surface">Path Preview (30 kombinasi)</span>Dipanggil backend/iframe sesuai pilihan merchant.</p>
            <div className="max-h-56 overflow-auto rounded-lg border border-outline-variant/20">
              <table className="w-full text-left text-body-sm">
                <thead className="bg-surface-container-low text-on-surface-variant"><tr><th className="px-3 py-2">Template</th><th className="px-3 py-2">filePath</th><th className="px-3 py-2">Preview Path</th></tr></thead>
                <tbody>
                  {APPEARANCE_COMBINATIONS.map((c) => (
                    <tr key={c.id} className={`border-t border-outline-variant/10 ${c.layout === layout && c.theme === theme ? 'bg-primary-fixed/10' : ''}`}>
                      <td className="px-3 py-2 font-medium text-on-surface">{c.name}</td>
                      <td className="px-3 py-2 font-mono text-[11px] text-on-surface-variant">{c.filePath}</td>
                      <td className="px-3 py-2 font-mono text-[11px] text-primary">{c.previewPath}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>

        <div className="xl:col-span-4">
          <div className="sticky top-20 rounded-xl bg-surface-container-lowest p-space-lg shadow-soft">
            <div className="mb-3 flex items-center justify-between">
              <div className="flex items-center gap-2"><span className="h-2 w-2 animate-pulse rounded-full bg-secondary" /><h2 className="text-headline-sm text-on-surface">Live Preview Pelanggan</h2></div>
              <span className="text-label-sm text-on-surface-variant">390 x 844 px</span>
            </div>
            <div className="mb-3 rounded-lg bg-surface-container-low px-3 py-2 text-label-sm text-on-surface-variant">
              Aktif: <span className="font-semibold text-on-surface">{activeConfig.name || config.name}</span>
              <div className="mt-1 break-all font-mono text-[10px]">filePath: {config.filePath}</div>
              <div className="break-all font-mono text-[10px]">path: {previewPath}</div>
            </div>
            <div className="mx-auto overflow-hidden rounded-[28px] border border-outline-variant/40 bg-[#111827] p-2 shadow-ambient" style={{ maxWidth: 390 }}>
              <div className="overflow-hidden rounded-[22px] bg-white" style={{ height: 700 }}>
                <MenuThemeRenderer config={config} merchant={DEFAULT_MERCHANT} menu={DEFAULT_MENU} options={options} />
              </div>
            </div>
            <p className="mt-3 flex items-start gap-2 text-body-sm text-on-surface-variant"><Icon name="sync" className="mt-0.5 text-[16px] text-secondary" />Perubahan tema tersinkron ke seluruh QR Meja setelah disimpan.</p>
          </div>
        </div>
      </div>
    </div>
  )
}
