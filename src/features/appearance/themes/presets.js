export const THEME_PRESETS = [
  {
    slug: 'warm-amber',
    name: 'Warm Amber',
    tokens: {
      bg: '#f7f3ec', surface: '#ffffff', surfaceAlt: '#efe9de',
      primary: '#f2a93b', primaryText: '#16202e', secondary: '#17756d',
      text: '#16202e', muted: '#606c7a', border: '#e3ddd2',
      heroFrom: '#f2a93b', heroTo: '#ffddb5', chipActiveBg: '#16202e', chipActiveText: '#ffffff',
    },
  },
  {
    slug: 'forest-teal',
    name: 'Forest Teal',
    tokens: {
      bg: '#f0fdfa', surface: '#ffffff', surfaceAlt: '#e6f6f3',
      primary: '#0f766e', primaryText: '#ffffff', secondary: '#134e4a',
      text: '#132a28', muted: '#5b7471', border: '#cfe5e1',
      heroFrom: '#0f766e', heroTo: '#99d7cf', chipActiveBg: '#134e4a', chipActiveText: '#ffffff',
    },
  },
  {
    slug: 'editorial-charcoal',
    name: 'Editorial Charcoal',
    tokens: {
      bg: '#fafafa', surface: '#ffffff', surfaceAlt: '#f0f0f0',
      primary: '#18181b', primaryText: '#ffffff', secondary: '#52525b',
      text: '#18181b', muted: '#71717a', border: '#e4e4e7',
      heroFrom: '#3f3f46', heroTo: '#a1a1aa', chipActiveBg: '#18181b', chipActiveText: '#ffffff',
    },
  },
  {
    slug: 'terracotta-roast',
    name: 'Terracotta Roast',
    tokens: {
      bg: '#fff7ed', surface: '#ffffff', surfaceAlt: '#fdebd8',
      primary: '#c2410c', primaryText: '#ffffff', secondary: '#9a3412',
      text: '#2b1408', muted: '#7c5a4a', border: '#f2d7c2',
      heroFrom: '#c2410c', heroTo: '#fdba74', chipActiveBg: '#7c2d12', chipActiveText: '#ffffff',
    },
  },
  {
    slug: 'matcha-sage',
    name: 'Matcha Sage',
    tokens: {
      bg: '#f7fee7', surface: '#ffffff', surfaceAlt: '#ecf5d6',
      primary: '#4d7c0f', primaryText: '#ffffff', secondary: '#3f6212',
      text: '#1a2e05', muted: '#5f6f4a', border: '#d7e6b8',
      heroFrom: '#65a30d', heroTo: '#d9f99d', chipActiveBg: '#365314', chipActiveText: '#ffffff',
    },
  },
  {
    slug: 'espresso-dark',
    name: 'Espresso Dark',
    tokens: {
      bg: '#1e293b', surface: '#273548', surfaceAlt: '#33465f',
      primary: '#d97706', primaryText: '#1a1205', secondary: '#fbbf24',
      text: '#f8fafc', muted: '#cbd5e1', border: '#475569',
      heroFrom: '#92400e', heroTo: '#d97706', chipActiveBg: '#d97706', chipActiveText: '#1a1205',
    },
  },
  {
    slug: 'berry-hibiscus',
    name: 'Berry Hibiscus',
    tokens: {
      bg: '#fdf2f8', surface: '#ffffff', surfaceAlt: '#fce7f1',
      primary: '#be185d', primaryText: '#ffffff', secondary: '#9d174d',
      text: '#3b0a24', muted: '#7a5065', border: '#f3cddd',
      heroFrom: '#db2777', heroTo: '#f9a8d4', chipActiveBg: '#831843', chipActiveText: '#ffffff',
    },
  },
  {
    slug: 'cream-latte',
    name: 'Cream Latte',
    tokens: {
      bg: '#fefce8', surface: '#ffffff', surfaceAlt: '#f8f1d8',
      primary: '#b45309', primaryText: '#ffffff', secondary: '#92400e',
      text: '#3b2208', muted: '#7a6448', border: '#eadfbc',
      heroFrom: '#d97706', heroTo: '#fde68a', chipActiveBg: '#78350f', chipActiveText: '#ffffff',
    },
  },
  {
    slug: 'midnight-navy',
    name: 'Midnight Navy',
    tokens: {
      bg: '#eff6ff', surface: '#ffffff', surfaceAlt: '#e3edfb',
      primary: '#1d4ed8', primaryText: '#ffffff', secondary: '#1e40af',
      text: '#172554', muted: '#5b6f93', border: '#cfdbf0',
      heroFrom: '#1d4ed8', heroTo: '#93c5fd', chipActiveBg: '#1e3a8a', chipActiveText: '#ffffff',
    },
  },
  {
    slug: 'olive-grove',
    name: 'Olive Grove',
    tokens: {
      bg: '#f4f7f0', surface: '#ffffff', surfaceAlt: '#e9efe0',
      primary: '#3f6212', primaryText: '#ffffff', secondary: '#365314',
      text: '#1f2e10', muted: '#657455', border: '#d6dfc8',
      heroFrom: '#4d7c0f', heroTo: '#bef264', chipActiveBg: '#365314', chipActiveText: '#ffffff',
    },
  },
]

export const THEME_BY_SLUG = Object.fromEntries(THEME_PRESETS.map((t) => [t.slug, t]))
export const DEFAULT_THEME_SLUG = 'warm-amber'
