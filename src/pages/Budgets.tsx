import { useState } from 'react'
import { Pencil, PieChart, Plus, Trash2 } from 'lucide-react'
import type { Budget } from '../interfaces'
import { useFinance } from '../context/FinanceContext'
import { useUI } from '../context/UIContext'
import Card from '../components/ui/Card'
import Modal from '../components/ui/Modal'
import ConfirmDialog from '../components/ui/ConfirmDialog'
import EmptyState from '../components/ui/EmptyState'
import BudgetForm from '../components/budgets/BudgetForm'
import BudgetProgress from '../components/budgets/BudgetProgress'
import { currentMonthKey, expenseOf, inMonth } from '../utils/stats'
import { formatMoney } from '../utils/format'

export default function Budgets() {
  const { budgets, transactions, addBudget, updateBudget, deleteBudget } = useFinance()
  const { toast } = useUI()
  const [editing, setEditing] = useState<Budget | 'new' | null>(null)
  const [toDelete, setToDelete] = useState<Budget | null>(null)

  const monthTx = inMonth(transactions, currentMonthKey())
  const spentOf = (cat: string) => expenseOf(monthTx.filter((t) => t.category === cat))

  const totalLimit = budgets.reduce((a, b) => a + b.limit, 0)
  const totalSpent = budgets.reduce((a, b) => a + spentOf(b.category), 0)
  const monthName = new Date().toLocaleDateString('tr-TR', { month: 'long', year: 'numeric' })

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-slate-900">Bütçe Limitleri</h2>
          <p className="text-sm capitalize text-slate-500">{monthName} · kategori bazlı aylık harcama limitleri</p>
        </div>
        <button className="btn-primary" onClick={() => setEditing('new')}>
          <Plus size={18} /> Limit Ekle
        </button>
      </div>

      {budgets.length > 0 && (
        <Card>
          <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
            <span className="font-medium text-slate-600">Toplam bütçe kullanımı</span>
            <span className="font-semibold tabular-nums text-slate-800">
              {formatMoney(totalSpent)} / {formatMoney(totalLimit)}
            </span>
          </div>
          <div className="mt-3 h-3 overflow-hidden rounded-full bg-slate-100">
            <div
              className={`h-full rounded-full ${totalSpent > totalLimit ? 'bg-rose-500' : 'bg-linear-to-r from-indigo-500 to-violet-500'}`}
              style={{ width: `${Math.min(100, totalLimit ? (totalSpent / totalLimit) * 100 : 0)}%` }}
            />
          </div>
          <p className="mt-2 text-xs text-slate-500">
            {totalSpent <= totalLimit ? `Bu ay ${formatMoney(totalLimit - totalSpent)} daha harcayabilirsin.` : `Bütçeyi ${formatMoney(totalSpent - totalLimit)} aştın!`}
          </p>
        </Card>
      )}

      {budgets.length ? (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {budgets.map((b) => {
            const spent = spentOf(b.category)
            const left = b.limit - spent
            return (
              <Card key={b.id}>
                <BudgetProgress category={b.category} limit={b.limit} spent={spent} />
                <div className="mt-4 flex items-center justify-between">
                  <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${left >= 0 ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-700'}`}>
                    {left >= 0 ? `${formatMoney(left)} kaldı` : `${formatMoney(-left)} aşıldı`}
                  </span>
                  <div className="flex gap-1">
                    <button className="icon-btn hover:text-indigo-600" onClick={() => setEditing(b)} aria-label="Düzenle" title="Düzenle">
                      <Pencil size={16} />
                    </button>
                    <button className="icon-btn hover:text-rose-600" onClick={() => setToDelete(b)} aria-label="Sil" title="Sil">
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              </Card>
            )
          })}
        </div>
      ) : (
        <Card>
          <EmptyState icon={<PieChart />} title="Bütçe limiti yok" text="Kategorilere aylık limit koyarak harcamalarını kontrol altında tut." />
        </Card>
      )}

      <Modal open={editing !== null} title={editing === 'new' ? 'Bütçe Limiti Ekle' : 'Bütçe Limitini Düzenle'} onClose={() => setEditing(null)} width="max-w-md">
        {editing !== null && (
          <BudgetForm
            initial={editing === 'new' ? undefined : editing}
            usedCategories={budgets.map((b) => b.category)}
            onCancel={() => setEditing(null)}
            onSubmit={(data) => {
              if (editing === 'new') addBudget(data)
              else updateBudget(editing.id, data)
              toast(editing === 'new' ? 'Limit eklendi' : 'Limit güncellendi')
              setEditing(null)
            }}
          />
        )}
      </Modal>

      <ConfirmDialog
        open={!!toDelete}
        message={`"${toDelete?.category}" kategorisinin bütçe limiti silinecek.`}
        onCancel={() => setToDelete(null)}
        onConfirm={() => {
          if (toDelete) deleteBudget(toDelete.id)
          setToDelete(null)
          toast('Limit silindi')
        }}
      />
    </div>
  )
}
