import type { Category, PaymentMethod, TransactionType } from '../interfaces'

export const CATEGORIES: Category[] = [
  // Gelir kategorileri
  { name: 'Maaş', type: 'income', color: '#10b981', icon: 'Briefcase' },
  { name: 'Serbest Çalışma', type: 'income', color: '#14b8a6', icon: 'Laptop' },
  { name: 'Yatırım Getirisi', type: 'income', color: '#22c55e', icon: 'TrendingUp' },
  { name: 'Diğer Gelir', type: 'income', color: '#84cc16', icon: 'PiggyBank' },
  // Gider kategorileri
  { name: 'Market', type: 'expense', color: '#6366f1', icon: 'ShoppingCart' },
  { name: 'Kira', type: 'expense', color: '#f59e0b', icon: 'House' },
  { name: 'Faturalar', type: 'expense', color: '#06b6d4', icon: 'Receipt' },
  { name: 'Ulaşım', type: 'expense', color: '#ec4899', icon: 'Bus' },
  { name: 'Yeme-İçme', type: 'expense', color: '#f97316', icon: 'Utensils' },
  { name: 'Alışveriş', type: 'expense', color: '#22c55e', icon: 'ShoppingBag' },
  { name: 'Eğlence', type: 'expense', color: '#a855f7', icon: 'Film' },
  { name: 'Sağlık', type: 'expense', color: '#ef4444', icon: 'HeartPulse' },
  { name: 'Eğitim', type: 'expense', color: '#3b82f6', icon: 'GraduationCap' },
  { name: 'Abonelikler', type: 'expense', color: '#0ea5e9', icon: 'Repeat' },
  { name: 'Diğer Gider', type: 'expense', color: '#64748b', icon: 'Ellipsis' },
]

export const PAYMENT_METHODS: PaymentMethod[] = ['Nakit', 'Kredi Kartı', 'Banka Kartı', 'Havale/EFT']

export const GOAL_COLORS = ['#6366f1', '#f59e0b', '#10b981', '#ec4899', '#06b6d4', '#a855f7']

export const categoriesByType = (type: TransactionType) => CATEGORIES.filter((c) => c.type === type)

export const getCategory = (name: string): Category =>
  CATEGORIES.find((c) => c.name === name) ?? { name, type: 'expense', color: '#64748b', icon: 'Ellipsis' }
