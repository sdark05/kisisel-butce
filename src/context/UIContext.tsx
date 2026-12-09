import { createContext, useCallback, useContext, useState, type ReactNode } from 'react'
import type { Transaction, TransactionType } from '../interfaces'
import Modal from '../components/ui/Modal'
import ConfirmDialog from '../components/ui/ConfirmDialog'
import TransactionForm from '../components/transactions/TransactionForm'
import { useFinance } from './FinanceContext'
import { formatMoney } from '../utils/format'

interface UIContextValue {
  openNewTransaction: (type?: TransactionType) => void
  openEditTransaction: (tx: Transaction) => void
  askDeleteTransaction: (tx: Transaction) => void
  toast: (message: string) => void
}

const UIContext = createContext<UIContextValue | null>(null)

type FormState = { open: false } | { open: true; type: TransactionType; tx?: Transaction }

/** İşlem ekleme/düzenleme penceresi her sayfadan açılabilsin diye global tutulur */
export function UIProvider({ children }: { children: ReactNode }) {
  const { addTransaction, updateTransaction, deleteTransaction } = useFinance()
  const [form, setForm] = useState<FormState>({ open: false })
  const [toDelete, setToDelete] = useState<Transaction | null>(null)
  const [toastMsg, setToastMsg] = useState<string | null>(null)

  const toast = useCallback((message: string) => {
    setToastMsg(message)
    window.setTimeout(() => setToastMsg(null), 2500)
  }, [])

  const close = useCallback(() => setForm({ open: false }), [])

  const value: UIContextValue = {
    openNewTransaction: (type = 'expense') => setForm({ open: true, type }),
    openEditTransaction: (tx) => setForm({ open: true, type: tx.type, tx }),
    askDeleteTransaction: (tx) => setToDelete(tx),
    toast,
  }

  return (
    <UIContext.Provider value={value}>
      {children}

      <Modal open={form.open} title={form.open && form.tx ? 'İşlemi Düzenle' : 'Yeni İşlem'} onClose={close}>
        {form.open && (
          <TransactionForm
            key={form.tx?.id ?? 'new-' + form.type}
            initial={form.tx}
            defaultType={form.type}
            onCancel={close}
            onSubmit={(data) => {
              if (form.tx) {
                updateTransaction(form.tx.id, data)
                toast('İşlem güncellendi')
              } else {
                addTransaction(data)
                toast(data.type === 'income' ? 'Gelir eklendi' : 'Gider eklendi')
              }
              close()
            }}
          />
        )}
      </Modal>

      <ConfirmDialog
        open={!!toDelete}
        title="İşlemi sil"
        message={toDelete ? `"${toDelete.title}" (${formatMoney(toDelete.amount)}) kaydı kalıcı olarak silinecek.` : ''}
        onCancel={() => setToDelete(null)}
        onConfirm={() => {
          if (toDelete) deleteTransaction(toDelete.id)
          setToDelete(null)
          toast('İşlem silindi')
        }}
      />

      {toastMsg && (
        <div className="animate-pop fixed bottom-6 left-1/2 z-[60] -translate-x-1/2 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-medium text-white shadow-lg">
          {toastMsg}
        </div>
      )}
    </UIContext.Provider>
  )
}

export function useUI() {
  const ctx = useContext(UIContext)
  if (!ctx) throw new Error('useUI, UIProvider içinde kullanılmalı')
  return ctx
}
