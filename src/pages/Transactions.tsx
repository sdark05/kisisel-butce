import { useMemo, useState, type ReactNode } from 'react'
import { ArrowDownRight, ArrowUpRight, Inbox, Search, Wallet } from 'lucide-react'
import { useFinance } from '../context/FinanceContext'
import { useUI } from '../context/UIContext'
import Card from '../components/ui/Card'
import EmptyState from '../components/ui/EmptyState'
import TransactionTable from '../components/transactions/TransactionTable'
import { CATEGORIES } from '../utils/categories'
import { MONTHS_SHORT, formatMoney, monthKey } from '../utils/format'
import { expenseOf, incomeOf } from '../utils/stats'

type TypeFilter = 'all' | 'income' | 'expense'
const PAGE_SIZE = 10

export default function Transactions() {
  const { transactions } = useFinance()
  const { openNewTransaction } = useUI()

  const [query, setQuery] = useState('')
  const [type, setType] = useState<TypeFilter>('all')
  const [category, setCategory] = useState('all')
  const [month, setMonth] = useState('all')
  const [page, setPage] = useState(1)

  // Kayıtlarda geçen ayların listesi
  const months = useMemo(() => [...new Set(transactions.map((t) => monthKey(t.date)))].sort().reverse(), [transactions])

  // Filtreleme
  const filtered = useMemo(() => {
    const q = query.trim().toLocaleLowerCase('tr')
    return transactions.filter(
      (t) =>
        (type === 'all' || t.type === type) &&
        (category === 'all' || t.category === category) &&
        (month === 'all' || monthKey(t.date) === month) &&
        (!q || t.title.toLocaleLowerCase('tr').includes(q) || t.category.toLocaleLowerCase('tr').includes(q) || (t.note ?? '').toLocaleLowerCase('tr').includes(q)),
    )
  }, [transactions, query, type, category, month])

  const pages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const current = Math.min(page, pages)
  const visible = filtered.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE)

  const inc = incomeOf(filtered)
  const exp = expenseOf(filtered)

  const resetPage = <T,>(fn: (v: T) => void) => (v: T) => {
    fn(v)
    setPage(1)
  }

  const monthLabel = (key: string) => {
    const [y, m] = key.split('-')
    return `${MONTHS_SHORT[Number(m) - 1]} ${y}`
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-slate-900">Gelir & Giderler</h2>
          <p className="text-sm text-slate-500">Tüm kayıtlarını görüntüle, düzenle ve sil</p>
        </div>
        <div className="flex gap-2">
          <button onClick={() => openNewTransaction('income')} className="btn bg-emerald-500 text-white hover:bg-emerald-600">
            <ArrowUpRight size={18} /> Gelir Ekle
          </button>
          <button onClick={() => openNewTransaction('expense')} className="btn bg-rose-500 text-white hover:bg-rose-600">
            <ArrowDownRight size={18} /> Gider Ekle
          </button>
        </div>
      </div>

      {/* Filtrelenmiş kayıtların özeti */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Summary label="Gelir" value={inc} className="text-emerald-600" icon={<ArrowUpRight size={18} />} bg="bg-emerald-100" />
        <Summary label="Gider" value={exp} className="text-rose-600" icon={<ArrowDownRight size={18} />} bg="bg-rose-100" />
        <Summary label="Net" value={inc - exp} className={inc - exp >= 0 ? 'text-indigo-600' : 'text-rose-600'} icon={<Wallet size={18} />} bg="bg-indigo-100" />
      </div>

      <Card>
        {/* Filtreler */}
        <div className="mb-4 flex flex-col gap-3 lg:flex-row lg:items-center">
          <div className="relative flex-1">
            <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input className="input pl-10" placeholder="İşlem, kategori veya not ara..." value={query} onChange={(e) => resetPage(setQuery)(e.target.value)} />
          </div>

          <div className="flex rounded-xl bg-slate-100 p-1 text-sm font-medium">
            {(
              [
                ['all', 'Tümü'],
                ['income', 'Gelir'],
                ['expense', 'Gider'],
              ] as const
            ).map(([val, label]) => (
              <button
                key={val}
                onClick={() => {
                  resetPage(setType)(val)
                  setCategory('all')
                }}
                className={`rounded-lg px-4 py-1.5 transition ${type === val ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
              >
                {label}
              </button>
            ))}
          </div>

          <select className="input lg:w-44" value={category} onChange={(e) => resetPage(setCategory)(e.target.value)} aria-label="Kategori filtresi">
            <option value="all">Tüm kategoriler</option>
            {CATEGORIES.filter((c) => type === 'all' || c.type === type).map((c) => (
              <option key={c.name}>{c.name}</option>
            ))}
          </select>

          <select className="input lg:w-36" value={month} onChange={(e) => resetPage(setMonth)(e.target.value)} aria-label="Ay filtresi">
            <option value="all">Tüm aylar</option>
            {months.map((m) => (
              <option key={m} value={m}>{monthLabel(m)}</option>
            ))}
          </select>
        </div>

        {visible.length ? (
          <>
            <TransactionTable items={visible} />
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4 text-sm text-slate-500">
              <span>
                {filtered.length} kayıttan {(current - 1) * PAGE_SIZE + 1}–{Math.min(current * PAGE_SIZE, filtered.length)} arası
              </span>
              <div className="flex flex-wrap gap-1">
                {Array.from({ length: pages }, (_, i) => i + 1).map((p) => (
                  <button
                    key={p}
                    onClick={() => setPage(p)}
                    className={`h-8 w-8 rounded-lg font-medium ${p === current ? 'bg-indigo-600 text-white' : 'hover:bg-slate-100'}`}
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>
          </>
        ) : (
          <EmptyState icon={<Inbox />} title="Kayıt bulunamadı" text="Filtreleri değiştirmeyi veya yeni bir işlem eklemeyi dene." />
        )}
      </Card>
    </div>
  )
}

function Summary({ label, value, className, icon, bg }: { label: string; value: number; className: string; icon: ReactNode; bg: string }) {
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-slate-200/70 bg-white p-4 shadow-sm">
      <span className={`flex h-10 w-10 items-center justify-center rounded-xl ${bg} ${className}`}>{icon}</span>
      <div>
        <p className="text-xs font-medium text-slate-500">{label}</p>
        <p className={`text-lg font-bold tabular-nums ${className}`}>{formatMoney(value)}</p>
      </div>
    </div>
  )
}
