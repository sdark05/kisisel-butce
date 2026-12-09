import { createContext, useContext, useMemo, type ReactNode } from 'react'
import type { BudgetInput, FinanceState, GoalInput, Transaction, TransactionInput } from '../interfaces'
import { useLocalStorage } from '../hooks/useLocalStorage'
import { createSeedData } from '../utils/seed'
import { uid } from '../utils/format'

interface FinanceContextValue extends FinanceState {
  // İşlemler (CRUD)
  addTransaction: (data: TransactionInput) => void
  updateTransaction: (id: string, data: TransactionInput) => void
  deleteTransaction: (id: string) => void
  // Bütçeler (CRUD)
  addBudget: (data: BudgetInput) => void
  updateBudget: (id: string, data: BudgetInput) => void
  deleteBudget: (id: string) => void
  // Hedefler (CRUD)
  addGoal: (data: GoalInput) => void
  updateGoal: (id: string, data: GoalInput) => void
  deleteGoal: (id: string) => void
  // Diğer
  setUserName: (name: string) => void
  resetDemo: () => void
  clearAll: () => void
}

const FinanceContext = createContext<FinanceContextValue | null>(null)

const STORAGE_KEY = 'cuzdanim:v1'

export function FinanceProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useLocalStorage<FinanceState>(STORAGE_KEY, createSeedData)

  const value = useMemo<FinanceContextValue>(() => {
    const sortTx = (list: Transaction[]) =>
      [...list].sort((a, b) => b.date.localeCompare(a.date) || b.createdAt - a.createdAt)

    return {
      ...state,
      transactions: sortTx(state.transactions),

      addTransaction: (data) =>
        setState((s) => ({ ...s, transactions: [...s.transactions, { ...data, id: uid(), createdAt: Date.now() }] })),
      updateTransaction: (id, data) =>
        setState((s) => ({ ...s, transactions: s.transactions.map((t) => (t.id === id ? { ...t, ...data } : t)) })),
      deleteTransaction: (id) => setState((s) => ({ ...s, transactions: s.transactions.filter((t) => t.id !== id) })),

      addBudget: (data) => setState((s) => ({ ...s, budgets: [...s.budgets, { ...data, id: uid() }] })),
      updateBudget: (id, data) =>
        setState((s) => ({ ...s, budgets: s.budgets.map((b) => (b.id === id ? { ...b, ...data } : b)) })),
      deleteBudget: (id) => setState((s) => ({ ...s, budgets: s.budgets.filter((b) => b.id !== id) })),

      addGoal: (data) => setState((s) => ({ ...s, goals: [...s.goals, { ...data, id: uid() }] })),
      updateGoal: (id, data) => setState((s) => ({ ...s, goals: s.goals.map((g) => (g.id === id ? { ...g, ...data } : g)) })),
      deleteGoal: (id) => setState((s) => ({ ...s, goals: s.goals.filter((g) => g.id !== id) })),

      setUserName: (userName) => setState((s) => ({ ...s, userName })),
      resetDemo: () => setState(createSeedData()),
      clearAll: () => setState((s) => ({ userName: s.userName, transactions: [], budgets: [], goals: [] })),
    }
  }, [state, setState])

  return <FinanceContext.Provider value={value}>{children}</FinanceContext.Provider>
}

export function useFinance() {
  const ctx = useContext(FinanceContext)
  if (!ctx) throw new Error('useFinance, FinanceProvider içinde kullanılmalı')
  return ctx
}
