import type { ReactNode } from 'react'
import { ArrowDownRight, ArrowUpRight } from 'lucide-react'
import { formatMoney } from '../../utils/format'

interface Props {
  label: string
  value: number
  icon: ReactNode
  tone: 'indigo' | 'emerald' | 'rose' | 'amber'
  change?: number // önceki aya göre %
  /** Artış iyi mi kötü mü? (gider için artış kötüdür) */
  upIsGood?: boolean
  hint?: string
}

const TONES = {
  indigo: 'from-indigo-50 to-white text-indigo-600 bg-indigo-100',
  emerald: 'from-emerald-50 to-white text-emerald-600 bg-emerald-100',
  rose: 'from-rose-50 to-white text-rose-600 bg-rose-100',
  amber: 'from-amber-50 to-white text-amber-600 bg-amber-100',
}

export default function StatCard({ label, value, icon, tone, change, upIsGood = true, hint }: Props) {
  const [from, to, text, bg] = TONES[tone].split(' ')
  const up = (change ?? 0) >= 0
  const good = up === upIsGood

  return (
    <div className={`rounded-2xl border border-slate-200/70 bg-linear-to-br ${from} ${to} p-5 shadow-sm`}>
      <div className="flex items-center gap-2.5">
        <span className={`flex h-9 w-9 items-center justify-center rounded-xl ${bg} ${text}`}>{icon}</span>
        <span className="text-sm font-medium text-slate-600">{label}</span>
      </div>
      <p className={`mt-4 text-2xl font-bold tracking-tight sm:text-[1.7rem] ${value < 0 ? 'text-rose-600' : 'text-slate-900'}`}>
        {formatMoney(value)}
      </p>
      <div className="mt-2 flex items-center gap-1.5 text-xs">
        {change !== undefined && (
          <span className={`inline-flex items-center gap-0.5 rounded-full px-2 py-0.5 font-semibold ${good ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'}`}>
            {up ? <ArrowUpRight size={13} /> : <ArrowDownRight size={13} />}
            %{Math.abs(change).toLocaleString('tr-TR', { maximumFractionDigits: 1 })}
          </span>
        )}
        {hint && <span className="text-slate-500">{hint}</span>}
      </div>
    </div>
  )
}
