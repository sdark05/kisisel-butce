import type { Transaction } from '../interfaces'
import { MONTHS_SHORT, monthKey, toISO } from './format'

export const sum = (list: Transaction[]) => list.reduce((acc, t) => acc + t.amount, 0)

export const incomeOf = (list: Transaction[]) => sum(list.filter((t) => t.type === 'income'))
export const expenseOf = (list: Transaction[]) => sum(list.filter((t) => t.type === 'expense'))

export const currentMonthKey = () => monthKey(toISO(new Date()))
export const previousMonthKey = () => {
  const d = new Date()
  return monthKey(toISO(new Date(d.getFullYear(), d.getMonth() - 1, 1)))
}

export const inMonth = (list: Transaction[], key: string) => list.filter((t) => monthKey(t.date) === key)

/** Son N ayın gelir / gider toplamı (grafik için) */
export function lastMonthsSummary(list: Transaction[], count = 6) {
  const now = new Date()
  return Array.from({ length: count }, (_, i) => {
    const d = new Date(now.getFullYear(), now.getMonth() - (count - 1 - i), 1)
    const key = monthKey(toISO(d))
    const items = inMonth(list, key)
    return { key, label: MONTHS_SHORT[d.getMonth()], gelir: incomeOf(items), gider: expenseOf(items) }
  })
}

/** Kategoriye göre gider dağılımı (büyükten küçüğe) */
export function expenseByCategory(list: Transaction[]) {
  const map = new Map<string, number>()
  list.filter((t) => t.type === 'expense').forEach((t) => map.set(t.category, (map.get(t.category) ?? 0) + t.amount))
  return [...map.entries()].map(([category, total]) => ({ category, total })).sort((a, b) => b.total - a.total)
}
