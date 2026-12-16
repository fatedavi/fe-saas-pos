export const MENU_LAYOUTS = [
  { slug: 'layout-a', name: 'Layout A', label: 'Foto Besar Dominan', description: 'Satu kolom vertikal dengan foto menu yang lebar dan menggugah selera.' },
  { slug: 'layout-b', name: 'Layout B', label: 'Kartu & Grid Rapi', description: 'Tampilan 2 kolom terstruktur, efisien untuk katalog menu yang banyak.' },
  { slug: 'layout-c', name: 'Layout C', label: 'Minimalis Tipografi', description: 'Fokus pada teks, tanpa foto besar, hemat data dan sangat cepat.' },
]

export const LAYOUT_BY_SLUG = Object.fromEntries(MENU_LAYOUTS.map((l) => [l.slug, l]))
export const DEFAULT_LAYOUT_SLUG = 'layout-a'
