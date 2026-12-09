const currency = new Intl.NumberFormat('tr-TR', { style: 'currency', currency: 'TRY', minimumFractionDigits: 2 })
const compact = new Intl.NumberFormat('tr-TR', { notation: 'compact', maximumFractionDigits: 1 })

export const formatMoney = (value: number) => currency.format(value)
export const formatCompact = (value: number) => compact.format(value)

export const formatDate = (iso: string) =>
  new Date(iso + 'T00:00:00').toLocaleDateString('tr-TR', { day: '2-digit', month: 'short', year: 'numeric' })

export const MONTHS_SHORT = ['Oca', 'Şub', 'Mar', 'Nis', 'May', 'Haz', 'Tem', 'Ağu', 'Eyl', 'Eki', 'Kas', 'Ara']

/** Bugünün tarihi YYYY-MM-DD biçiminde (yerel saat) */
export const todayISO = () => toISO(new Date())

export const toISO = (d: Date) => {
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${d.getFullYear()}-${m}-${day}`
}

/** "2026-12" gibi ay anahtarı */
export const monthKey = (iso: string) => iso.slice(0, 7)

export const uid = () =>
  typeof crypto !== 'undefined' && 'randomUUID' in crypto
    ? crypto.randomUUID()
    : Date.now().toString(36) + Math.random().toString(36).slice(2)

/** Önceki aya göre yüzde değişim */
export const percentChange = (current: number, previous: number) =>
  previous === 0 ? (current === 0 ? 0 : 100) : ((current - previous) / previous) * 100

/** Kullanıcının yazdığı tutarı sayıya çevirir: "1.234,50" -> 1234.5, "1234.5" -> 1234.5 */
export const parseAmount = (text: string) => {
  const t = text.trim().replace(/\s|₺/g, '')
  if (!t) return NaN
  const normalized = t.includes(',') ? t.replace(/\./g, '').replace(',', '.') : t
  return Number(normalized)
}
