import { resolveAppearanceConfig } from '../themes/catalog'
import { THEME_BY_SLUG } from '../themes/presets'
import LayoutAFotoBesar from './layouts/LayoutAFotoBesar'
import LayoutBKartuGrid from './layouts/LayoutBKartuGrid'
import LayoutCMinimalis from './layouts/LayoutCMinimalis'

const LAYOUT_COMPONENTS = {
  'layout-a': LayoutAFotoBesar,
  'layout-b': LayoutBKartuGrid,
  'layout-c': LayoutCMinimalis,
}

export const DEFAULT_MENU = [
  { id: 'm1', name: 'Kopi Susu Senopati Gula Aren', category: 'Kopi Signature', price: 28000, description: 'Perpaduan espresso house blend Arabika, susu segar creamy, dan gula aren organik pilihan.', badge: 'BESTSELLER', photoUrl: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=800&q=80&auto=format&fit=crop' },
  { id: 'm2', name: 'V60 Flores Bajawa Honey', category: 'Manual Brew', price: 35000, description: 'Seduhan manual pour-over dengan karakter rasa manis madu, cokelat hitam, dan jeruk segar.', badge: '', photoUrl: 'https://images.unsplash.com/photo-1504630083234-14187a9df0f5?w=800&q=80&auto=format&fit=crop' },
  { id: 'm3', name: 'Matcha Latte Uji', category: 'Non-Kopi', price: 34000, description: 'Ceremonial matcha Jepang dengan oat milk lembut, rasa earthy dan creamy.', badge: '', photoUrl: 'https://images.unsplash.com/photo-1515823064-d6e0c04616a7?w=800&q=80&auto=format&fit=crop' },
  { id: 'm4', name: 'Croissant Butter Artisan', category: 'Pastry', price: 32000, description: 'Pastry renyah berlapis dengan mentega Prancis premium, dipanggang hangat setiap pagi.', badge: 'FAVORIT', photoUrl: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=800&q=80&auto=format&fit=crop' },
]

export const DEFAULT_MERCHANT = {
  name: 'Kopi Ruang Tenang - Senopati',
  slug: 'ruang-tenang',
  tagline: 'Nikmati seduhan kopi nusantara pilihan & pastry hangat langsung dari meja Anda.',
  table: 'Meja 04',
}

export function normalizeMenu(items) {
  if (!Array.isArray(items) || items.length === 0) return DEFAULT_MENU
  return items.map((item, index) => ({
    id: item.id ?? item.productId ?? `m-${index + 1}`,
    name: item.name ?? 'Menu',
    category: item.category ?? item.categoryName ?? 'Menu',
    price: Number(item.price ?? 0),
    description: item.description ?? item.desc ?? '',
    badge: item.badge ?? (item.isBestSeller ? 'BESTSELLER' : ''),
    photoUrl: item.photoUrl ?? item.imageUrl ?? item.photo ?? '',
  }))
}

export default function MenuThemeRenderer({ config, merchant, menu, options }) {
  const resolved = resolveAppearanceConfig(config)
  const theme = THEME_BY_SLUG[resolved.theme] || THEME_BY_SLUG['warm-amber']
  const Layout = LAYOUT_COMPONENTS[resolved.layout] || LAYOUT_COMPONENTS['layout-a']
  const mergedMerchant = { ...DEFAULT_MERCHANT, ...(merchant || {}) }
  const mergedOptions = { showCover: true, showBestseller: true, darkAuto: false, ...(options || {}) }
  const items = normalizeMenu(menu)

  return <Layout theme={theme} merchant={mergedMerchant} menu={items} options={mergedOptions} config={resolved} />
}
