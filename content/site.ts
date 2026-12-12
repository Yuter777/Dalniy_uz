// Sayt manzili va nomi — butun loyiha shu yerdan oladi.
// Domen ulanganda faqat shu qatorni tekshiring.
export const SITE_URL = 'https://dalniy.uz'
export const SITE_NAME = 'DALNIY.UZ'

/**
 * Google Search Console va Yandex Webmaster uchun tasdiqlash kodlari (meta-teg usuli).
 * Kabinet `<meta name="..." content="KOD" />` beradi — shu yerga faqat KOD ni qo‘ying.
 * Bo‘sh qolsa, teg umuman chiqmaydi. DNS (TXT) orqali tasdiqlansa, bu yerga yozish shart emas.
 */
export const SITE_VERIFICATION = {
  google: '', // <meta name="google-site-verification">
  yandex: '', // <meta name="yandex-verification">
}

export const LOCALES = ['uz', 'ru'] as const
export type Locale = (typeof LOCALES)[number]
export const DEFAULT_LOCALE: Locale = 'uz'

/** Ikki tildagi matn. */
export type L10n<T = string> = Record<Locale, T>

/** Nisbiy yo‘ldan to‘liq URL yasaydi: '/ru' -> 'https://dalniy.uz/ru' */
export function absoluteUrl(path: string): string {
  if (/^https?:\/\//.test(path)) return path
  if (path === '/' || path === '') return `${SITE_URL}/`
  return `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`.replace(/\/+$/, '')
}
