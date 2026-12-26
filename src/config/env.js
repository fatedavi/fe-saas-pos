const fallbackUrl = typeof window !== 'undefined' ? window.location.origin : 'http://localhost:5173'

const read = (key, fallback = '') => import.meta.env[key] ?? fallback

export const env = {
  appName: read('VITE_APP_NAME', 'Kasora POS'),
  appEnv: read('VITE_APP_ENV', 'development'),
  appUrl: read('VITE_APP_URL', fallbackUrl),
  apiBaseUrl: read('VITE_API_BASE_URL', '/api'),
  enableMock: read('VITE_ENABLE_MOCK', 'true') === 'true',
  defaultMerchantSlug: read('VITE_DEFAULT_MERCHANT_SLUG', 'ruang-tenang'),
}

export const isProduction = env.appEnv === 'production'
