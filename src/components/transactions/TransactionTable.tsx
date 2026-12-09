import { Pencil, Trash2 } from 'lucide-react'
import type { Transaction } from '../../interfaces'
import CategoryIcon from '../ui/CategoryIcon'
import { formatDate, formatMoney } from '../../utils/format'
import { useUI } from '../../context/UIContext'

interface Props {
  items: Transaction[]
  compact?: boolean // panoda daha az sütun
}

function Amount({ t }: { t: Transaction }) {
  return (
    <span className={`font-semibold tabular-nums ${t.type === 'income' ? 'text-emerald-600' : 'text-rose-600'}`}>
      {t.type === 'income' ? '+' : '−'}
      {formatMoney(t.amount)}
    </span>
  )
}

function Actions({ t }: { t: Transaction }) {
  const { openEditTransaction, askDeleteTransaction } = useUI()
  return (
    <div className="flex justify-end gap-1">
      <button onClick={() => openEditTransaction(t)} className="icon-btn hover:text-indigo-600" aria-label={`${t.title} düzenle`} title="Düzenle">
        <Pencil size={16} />
      </button>
      <button onClick={() => askDeleteTransaction(t)} className="icon-btn hover:text-rose-600" aria-label={`${t.title} sil`} title="Sil">
        <Trash2 size={16} />
      </button>
    </div>
  )
}

/** Gelir ve giderleri listeleyen tablo (mobilde kart görünümü) */
export default function TransactionTable({ items, compact = false }: Props) {
  return (
    <>
      {/* Masaüstü tablo */}
      <div className="hidden overflow-x-auto md:block">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-slate-200 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
              <th className="py-3 pr-3">İşlem</th>
              <th className="px-3 py-3">Kategori</th>
              <th className="px-3 py-3">Tarih</th>
              {!compact && <th className="px-3 py-3">Ödeme</th>}
              <th className="px-3 py-3 text-right">Tutar</th>
              <th className="py-3 pl-3 text-right">İşlemler</th>
            </tr>
          </thead>
          <tbody>
            {items.map((t) => (
              <tr key={t.id} className="group border-b border-slate-100 last:border-0 hover:bg-slate-50/70">
                <td className="py-3 pr-3">
                  <div className="flex items-center gap-3">
                    <CategoryIcon category={t.category} size="sm" />
                    <div className="min-w-0">
                      <p className="truncate font-medium text-slate-800">{t.title}</p>
                      {t.note && !compact && <p className="truncate text-xs text-slate-400">{t.note}</p>}
                    </div>
                  </div>
                </td>
                <td className="px-3 py-3 text-slate-600">{t.category}</td>
                <td className="whitespace-nowrap px-3 py-3 text-slate-600">{formatDate(t.date)}</td>
                {!compact && (
                  <td className="px-3 py-3">
                    <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600">{t.method}</span>
                  </td>
                )}
                <td className="whitespace-nowrap px-3 py-3 text-right"><Amount t={t} /></td>
                <td className="py-3 pl-3"><Actions t={t} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobil liste */}
      <ul className="divide-y divide-slate-100 md:hidden">
        {items.map((t) => (
          <li key={t.id} className="flex items-center gap-3 py-3">
            <CategoryIcon category={t.category} size="sm" />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-slate-800">{t.title}</p>
              <p className="text-xs text-slate-500">{t.category} · {formatDate(t.date)}</p>
            </div>
            <div className="flex flex-col items-end gap-0.5 text-sm">
              <Amount t={t} />
              <Actions t={t} />
            </div>
          </li>
        ))}
      </ul>
    </>
  )
}
