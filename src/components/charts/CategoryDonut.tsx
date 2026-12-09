import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts'
import { getCategory } from '../../utils/categories'
import { formatMoney } from '../../utils/format'

interface Props {
  data: { category: string; total: number }[]
}

/** Kategorilere göre gider dağılımı (halka grafik + açıklama listesi) */
export default function CategoryDonut({ data }: Props) {
  const total = data.reduce((a, d) => a + d.total, 0)
  const top = data.slice(0, 6)

  return (
    <div className="flex flex-col items-center gap-6 sm:flex-row xl:flex-col 2xl:flex-row">
      <div className="relative h-48 w-48 shrink-0">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie data={top} dataKey="total" nameKey="category" innerRadius={58} outerRadius={88} paddingAngle={3} cornerRadius={6} stroke="none" isAnimationActive={false}>
              {top.map((d) => (
                <Cell key={d.category} fill={getCategory(d.category).color} />
              ))}
            </Pie>
            <Tooltip formatter={(v) => formatMoney(Number(v))} contentStyle={{ borderRadius: 12, border: '1px solid #e2e8f0' }} />
          </PieChart>
        </ResponsiveContainer>
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-xs text-slate-500">Toplam</span>
          <span className="text-sm font-bold text-slate-800">{formatMoney(total)}</span>
        </div>
      </div>

      <ul className="w-full min-w-0 space-y-2.5">
        {top.map((d) => (
          <li key={d.category} className="flex items-center gap-3 text-sm">
            <span className="h-3 w-1.5 shrink-0 rounded-full" style={{ backgroundColor: getCategory(d.category).color }} />
            <span className="min-w-0 flex-1 truncate text-slate-600">{d.category}</span>
            <span className="text-xs text-slate-400">%{total ? Math.round((d.total / total) * 100) : 0}</span>
            <span className="shrink-0 text-right font-semibold tabular-nums text-slate-800">{formatMoney(d.total)}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
