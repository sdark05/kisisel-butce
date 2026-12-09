import type { FinanceState, PaymentMethod, Transaction } from '../interfaces'
import { toISO, uid } from './format'

// İlk açılışta uygulama boş görünmesin diye son 6 ayın örnek verisi üretilir.
type Row = [type: 'income' | 'expense', title: string, amount: number, category: string, day: number, method: PaymentMethod]

const MONTHLY: Row[] = [
  ['income', 'Aylık Maaş', 42000, 'Maaş', 1, 'Havale/EFT'],
  ['expense', 'Ev Kirası', 14000, 'Kira', 3, 'Havale/EFT'],
  ['expense', 'Elektrik Faturası', 850, 'Faturalar', 8, 'Banka Kartı'],
  ['expense', 'İnternet', 450, 'Faturalar', 10, 'Kredi Kartı'],
  ['expense', 'Netflix', 230, 'Abonelikler', 12, 'Kredi Kartı'],
  ['expense', 'Spotify', 100, 'Abonelikler', 15, 'Kredi Kartı'],
  ['expense', 'Haftalık Market', 2400, 'Market', 6, 'Banka Kartı'],
  ['expense', 'Market Alışverişi', 1850, 'Market', 20, 'Kredi Kartı'],
  ['expense', 'İstanbulkart Dolum', 900, 'Ulaşım', 5, 'Nakit'],
]

const EXTRAS: Row[][] = [
  [['expense', 'Kışlık Mont', 3200, 'Alışveriş', 14, 'Kredi Kartı'], ['income', 'Web Sitesi Projesi', 8500, 'Serbest Çalışma', 18, 'Havale/EFT']],
  [['expense', 'Sinema', 480, 'Eğlence', 9, 'Kredi Kartı'], ['expense', 'Diş Hekimi', 2500, 'Sağlık', 22, 'Kredi Kartı']],
  [['expense', 'Udemy Kursu', 650, 'Eğitim', 4, 'Kredi Kartı'], ['expense', 'Akşam Yemeği', 1350, 'Yeme-İçme', 17, 'Kredi Kartı']],
  [['income', 'Logo Tasarımı', 5000, 'Serbest Çalışma', 11, 'Havale/EFT'], ['expense', 'Konser Bileti', 1200, 'Eğlence', 25, 'Kredi Kartı']],
  [['expense', 'Kulaklık', 2900, 'Alışveriş', 7, 'Kredi Kartı'], ['income', 'Fon Getirisi', 1800, 'Yatırım Getirisi', 28, 'Havale/EFT']],
  [['expense', 'Kahve & Tatlı', 420, 'Yeme-İçme', 2, 'Nakit'], ['expense', 'Kitaplar', 780, 'Eğitim', 3, 'Banka Kartı']],
]

export function createSeedData(): FinanceState {
  const now = new Date()
  const transactions: Transaction[] = []

  for (let back = 5; back >= 0; back--) {
    const base = new Date(now.getFullYear(), now.getMonth() - back, 1)
    const lastDay = new Date(base.getFullYear(), base.getMonth() + 1, 0).getDate()
    const rows = [...MONTHLY, ...EXTRAS[5 - back]]

    rows.forEach(([type, title, amount, category, day, method], i) => {
      const date = new Date(base.getFullYear(), base.getMonth(), Math.min(day, lastDay))
      if (date > now) return // gelecekteki işlemleri ekleme
      // Aydan aya ufak değişiklik olsun
      const jitter = type === 'expense' && category !== 'Kira' ? 1 + (((back * 7 + i * 3) % 9) - 4) / 20 : 1
      transactions.push({
        id: uid(),
        type,
        title,
        amount: Math.round(amount * jitter),
        category,
        date: toISO(date),
        method,
        createdAt: date.getTime() + i,
      })
    })
  }

  const nextYear = new Date(now.getFullYear() + 1, now.getMonth(), 1)
  const in6Months = new Date(now.getFullYear(), now.getMonth() + 6, 1)

  return {
    userName: 'Kullanıcı',
    transactions,
    budgets: [
      { id: uid(), category: 'Market', limit: 5000 },
      { id: uid(), category: 'Yeme-İçme', limit: 2000 },
      { id: uid(), category: 'Eğlence', limit: 1500 },
      { id: uid(), category: 'Faturalar', limit: 1500 },
      { id: uid(), category: 'Alışveriş', limit: 3000 },
    ],
    goals: [
      { id: uid(), title: 'Yeni Laptop', target: 60000, saved: 27500, deadline: toISO(in6Months), color: '#6366f1' },
      { id: uid(), title: 'Yaz Tatili', target: 35000, saved: 12000, deadline: toISO(nextYear), color: '#f59e0b' },
      { id: uid(), title: 'Acil Durum Fonu', target: 100000, saved: 64000, deadline: toISO(nextYear), color: '#10b981' },
    ],
  }
}
