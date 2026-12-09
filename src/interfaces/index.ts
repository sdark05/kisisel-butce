// Uygulamada kullanılan tüm veri tipleri (Interfaces)

export type TransactionType = 'income' | 'expense'

export type PaymentMethod = 'Nakit' | 'Kredi Kartı' | 'Banka Kartı' | 'Havale/EFT'

export interface Transaction {
  id: string
  type: TransactionType
  title: string
  amount: number
  category: string
  date: string // YYYY-MM-DD
  method: PaymentMethod
  note?: string
  createdAt: number
}

export interface Budget {
  id: string
  category: string
  limit: number // aylık limit
}

export interface Goal {
  id: string
  title: string
  target: number
  saved: number
  deadline: string // YYYY-MM-DD
  color: string
}

export interface Category {
  name: string
  type: TransactionType
  color: string
  icon: string // lucide ikon adı
}

export interface FinanceState {
  transactions: Transaction[]
  budgets: Budget[]
  goals: Goal[]
  userName: string
}

// Form verileri: id ve createdAt sistem tarafından üretilir
export type TransactionInput = Omit<Transaction, 'id' | 'createdAt'>
export type BudgetInput = Omit<Budget, 'id'>
export type GoalInput = Omit<Goal, 'id'>
