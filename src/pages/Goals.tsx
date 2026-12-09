import { useState } from 'react'
import { CalendarDays, Pencil, Plus, Target, Trash2 } from 'lucide-react'
import type { Goal } from '../interfaces'
import { useFinance } from '../context/FinanceContext'
import { useUI } from '../context/UIContext'
import Card from '../components/ui/Card'
import Modal from '../components/ui/Modal'
import ConfirmDialog from '../components/ui/ConfirmDialog'
import EmptyState from '../components/ui/EmptyState'
import ProgressRing from '../components/ui/ProgressRing'
import GoalForm from '../components/goals/GoalForm'
import { formatDate, formatMoney } from '../utils/format'

export default function Goals() {
  const { goals, addGoal, updateGoal, deleteGoal } = useFinance()
  const { toast } = useUI()
  const [editing, setEditing] = useState<Goal | 'new' | null>(null)
  const [toDelete, setToDelete] = useState<Goal | null>(null)

  const monthsLeft = (deadline: string) => {
    const d = new Date(deadline + 'T00:00:00')
    const now = new Date()
    return Math.max(1, (d.getFullYear() - now.getFullYear()) * 12 + d.getMonth() - now.getMonth())
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-slate-900">Birikim Hedefleri</h2>
          <p className="text-sm text-slate-500">Hayalindeki şeyler için birikim planı yap</p>
        </div>
        <button className="btn-primary" onClick={() => setEditing('new')}>
          <Plus size={18} /> Hedef Ekle
        </button>
      </div>

      {goals.length ? (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {goals.map((g) => {
            const pct = (g.saved / g.target) * 100
            const remaining = Math.max(0, g.target - g.saved)
            return (
              <Card key={g.id}>
                <div className="flex items-start gap-4">
                  <ProgressRing percent={pct} color={g.color} size={84} />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-lg font-semibold text-slate-800">{g.title}</p>
                    <p className="mt-0.5 flex items-center gap-1 text-xs text-slate-500">
                      <CalendarDays size={13} /> {formatDate(g.deadline)}
                    </p>
                    <p className="mt-2 text-sm tabular-nums text-slate-600">
                      <span className="font-semibold text-slate-900">{formatMoney(g.saved)}</span> / {formatMoney(g.target)}
                    </p>
                  </div>
                </div>
                <div className="mt-4 flex items-center justify-between gap-2 border-t border-slate-100 pt-3">
                  <p className="text-xs text-slate-500">
                    {remaining > 0 ? (
                      <>Aylık ~<b className="text-slate-700">{formatMoney(remaining / monthsLeft(g.deadline))}</b> biriktirmelisin</>
                    ) : (
                      <span className="font-semibold text-emerald-600">🎉 Hedefe ulaşıldı!</span>
                    )}
                  </p>
                  <div className="flex gap-1">
                    <button className="icon-btn hover:text-indigo-600" onClick={() => setEditing(g)} aria-label="Düzenle" title="Düzenle">
                      <Pencil size={16} />
                    </button>
                    <button className="icon-btn hover:text-rose-600" onClick={() => setToDelete(g)} aria-label="Sil" title="Sil">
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
          <EmptyState icon={<Target />} title="Henüz hedef yok" text="Tatil, telefon ya da acil durum fonu... İlk hedefini ekle." />
        </Card>
      )}

      <Modal open={editing !== null} title={editing === 'new' ? 'Yeni Hedef' : 'Hedefi Düzenle'} onClose={() => setEditing(null)} width="max-w-md">
        {editing !== null && (
          <GoalForm
            initial={editing === 'new' ? undefined : editing}
            onCancel={() => setEditing(null)}
            onSubmit={(data) => {
              if (editing === 'new') addGoal(data)
              else updateGoal(editing.id, data)
              toast(editing === 'new' ? 'Hedef eklendi' : 'Hedef güncellendi')
              setEditing(null)
            }}
          />
        )}
      </Modal>

      <ConfirmDialog
        open={!!toDelete}
        message={`"${toDelete?.title}" hedefi silinecek.`}
        onCancel={() => setToDelete(null)}
        onConfirm={() => {
          if (toDelete) deleteGoal(toDelete.id)
          setToDelete(null)
          toast('Hedef silindi')
        }}
      />
    </div>
  )
}
