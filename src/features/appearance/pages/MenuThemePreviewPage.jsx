import { useEffect, useMemo, useState } from 'react'
import { useParams, useSearchParams } from 'react-router-dom'
import { api } from '@/lib/api'
import MenuThemeRenderer, { DEFAULT_MENU, DEFAULT_MERCHANT } from '../components/MenuThemeRenderer'
import { resolveAppearanceConfig } from '../themes/catalog'

function useQueryConfig() {
  const [params] = useSearchParams()
  const obj = {}
  for (const [k, v] of params.entries()) obj[k] = v
  // support nested-style ?data[filePath]=...
  for (const [k, v] of params.entries()) {
    const m = k.match(/^data\[(.+)\]$/)
    if (m) obj[m[1]] = v
  }
  return obj
}

export default function MenuThemePreviewPage({ fixedConfig }) {
  const { layout, theme, '*': splat } = useParams()
  const query = useQueryConfig()
  const [remote, setRemote] = useState(null)

  const filePathFromRoute = splat ? splat.replace(/^\/+/, '') : undefined

  const config = useMemo(() => {
    return resolveAppearanceConfig({
      ...(fixedConfig || {}),
      ...(remote || {}),
      ...(filePathFromRoute ? { filePath: filePathFromRoute } : {}),
      ...(layout ? { layout } : {}),
      ...(theme ? { theme } : {}),
      ...query,
    })
  }, [fixedConfig, remote, filePathFromRoute, layout, theme, query])

  useEffect(() => {
    // Optional: backend can provide config by filePath/template endpoint via query ?source=/app/appearance
    const source = query.source || query.configUrl || query.endpoint
    if (!source) return
    let alive = true
    api.get(source)
      .then((res) => { if (alive) setRemote(res?.data ?? res) })
      .catch(() => { /* preview tetap render dengan fallback */ })
    return () => { alive = false }
  }, [query.source, query.configUrl, query.endpoint])

  const merchant = {
    ...DEFAULT_MERCHANT,
    ...(config.source?.merchant || {}),
    name: config.source?.merchantName ?? config.source?.merchant?.name ?? DEFAULT_MERCHANT.name,
    slug: config.source?.merchantSlug ?? config.source?.merchant?.slug ?? DEFAULT_MERCHANT.slug,
  }
  const menu = config.source?.menu || config.source?.items || DEFAULT_MENU
  const options = {
    showCover: config.source?.showCover ?? config.source?.show_cover ?? true,
    showBestseller: config.source?.showBestseller ?? config.source?.show_bestseller ?? true,
    darkAuto: config.source?.darkAuto ?? config.source?.dark_auto ?? false,
  }

  return (
    <div className="flex min-h-screen justify-center bg-[#e9edf5]">
      <div className="min-h-screen w-full max-w-[430px] shadow-[0_0_60px_rgba(18,28,42,0.12)]" data-layout={config.layout} data-theme={config.theme} data-template-id={config.templateId ?? ''} data-file-path={config.filePath ?? ''}>
        <MenuThemeRenderer config={config} merchant={merchant} menu={menu} options={options} />
      </div>
    </div>
  )
}
