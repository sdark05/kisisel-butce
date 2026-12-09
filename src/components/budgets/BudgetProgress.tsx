import CategoryIcon from '../ui/CategoryIcon'
import { formatMoney } from '../../utils/format'

interface Props {
  category: string
  limit: number
  spent: number
}

/** Kategori harcamasının limite oranını gösteren çubuk */
export default function BudgetProgress({ category, limit, spent }: Props) {
  const pct = limit > 0 ? (spent / limit) * 100 : 0
  const bar = pct >= 100 ? 'bg-rose-500' : pct >= 80 ? 'bg-amber-500' : 'bg-indigo-500'

  return (
    <div className="flex items-center gap-3">
      <CategoryIcon category={category} size="sm" />
      <div className="min-w-0 flex-1">
        <div className="mb-1.5 flex justify-between text-sm">
          <span className="font-medium text-slate-700">{category}</span>
          <span className="tabular-nums text-slate-500">
            {formatMoney(spent)} <span className="text-slate-400">/ {formatMoney(limit)}</span>
          </span>
        </div>
        <div className="h-2 overflow-hidden rounded-full bg-slate-100">
          <div className={`h-full rounded-full ${bar} transition-all`} style={{ width: `${Math.min(100, pct)}%` }} />
        </div>
      </div>
    </div>
  )
}
