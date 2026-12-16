import { MENU_LAYOUTS, DEFAULT_LAYOUT_SLUG } from './layouts'
import { THEME_PRESETS, DEFAULT_THEME_SLUG } from './presets'

function slugToFileSegment(slug) {
  return slug.replace(/-/g, '_')
}

export const APPEARANCE_COMBINATIONS = MENU_LAYOUTS.flatMap((layout, layoutIndex) =>
  THEME_PRESETS.map((theme, themeIndex) => {
    const filePath = `layouts/${layout.slug}/${slugToFileSegment(theme.slug)}`
    return {
      id: layoutIndex * THEME_PRESETS.length + themeIndex + 1,
      layout: layout.slug,
      theme: theme.slug,
      layoutName: layout.name,
      layoutLabel: layout.label,
      themeName: theme.name,
      name: `${layout.name} - ${theme.name}`,
      filePath,
      previewPath: `/preview/tampilan/${layout.slug}/${theme.slug}`,
    }
  }),
)

export const COMBINATION_BY_KEY = Object.fromEntries(
  APPEARANCE_COMBINATIONS.map((c) => [`${c.layout}__${c.theme}`, c]),
)
export const COMBINATION_BY_FILE_PATH = Object.fromEntries(
  APPEARANCE_COMBINATIONS.map((c) => [c.filePath, c]),
)
export const COMBINATION_BY_ID = Object.fromEntries(
  APPEARANCE_COMBINATIONS.map((c) => [String(c.id), c]),
)

// Example mapping for backend sample: { templateId:1, name:"Layout Classic", filePath:"layouts/classic" }
const FILE_PATH_ALIASES = {
  'layouts/classic': 'layout-a__warm-amber',
  'layouts/classic/warm_amber': 'layout-a__warm-amber',
}

function normalizeFilePath(filePath) {
  if (!filePath) return ''
  return String(filePath).trim().replace(/^\/+/, '').replace(/\.html?$/i, '').toLowerCase()
}

export function resolveAppearanceConfig(input = {}) {
  const raw = typeof input === 'string' ? { filePath: input } : (input || {})
  const data = raw.data && typeof raw.data === 'object' ? raw.data : raw

  const filePath = normalizeFilePath(data.filePath ?? data.file_path ?? data.templatePath ?? data.template_path)
  const templateId = data.templateId ?? data.template_id ?? data.id
  let layout = (data.layout ?? data.layoutSlug ?? data.layout_slug ?? data.layoutCode ?? '').toString().trim().toLowerCase()
  let theme = (data.theme ?? data.themeSlug ?? data.theme_slug ?? data.color ?? data.colorSlug ?? '').toString().trim().toLowerCase()

  if (filePath && COMBINATION_BY_FILE_PATH[filePath]) {
    const c = COMBINATION_BY_FILE_PATH[filePath]
    layout = c.layout
    theme = c.theme
  } else if (filePath && FILE_PATH_ALIASES[filePath]) {
    const c = COMBINATION_BY_KEY[FILE_PATH_ALIASES[filePath]]
    if (c) { layout = c.layout; theme = c.theme }
  } else if (templateId != null && COMBINATION_BY_ID[String(templateId)]) {
    const c = COMBINATION_BY_ID[String(templateId)]
    layout = c.layout
    theme = c.theme
  }

  const layoutOk = MENU_LAYOUTS.some((l) => l.slug === layout)
  const themeOk = THEME_PRESETS.some((t) => t.slug === theme)
  const resolvedLayout = layoutOk ? layout : DEFAULT_LAYOUT_SLUG
  const resolvedTheme = themeOk ? theme : DEFAULT_THEME_SLUG
  const combination = COMBINATION_BY_KEY[`${resolvedLayout}__${resolvedTheme}`]

  return {
    layout: resolvedLayout,
    theme: resolvedTheme,
    templateId: data.templateId ?? data.template_id ?? combination?.id ?? null,
    name: data.name ?? combination?.name ?? null,
    filePath: filePath || combination?.filePath || null,
    combination,
    source: data,
  }
}

export function buildAppearancePayload({ layout, theme }) {
  const config = resolveAppearanceConfig({ layout, theme })
  return {
    templateId: config.combination?.id ?? null,
    name: config.combination?.name ?? null,
    filePath: config.combination?.filePath ?? null,
    layout: config.layout,
    theme: config.theme,
  }
}

export const DEFAULT_APPEARANCE = resolveAppearanceConfig({ layout: DEFAULT_LAYOUT_SLUG, theme: DEFAULT_THEME_SLUG })
