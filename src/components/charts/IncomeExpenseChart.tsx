import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { formatCompact, formatMoney } from '../../utils/format'

interface Props {
  data: { label: string; gelir: number; gider: number }[]
}

/** Son aylara ait gelir - gider sütun grafiği */
export default function IncomeExpenseChart({ data }: Props) {
  return (
    <div className="h-72 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} barGap={6} margin={{ top: 8, right: 4, left: -8, bottom: 0 }}>
          <CartesianGrid vertical={false} stroke="#eef2f7" />
          <XAxis dataKey="label" tickLine={false} axisLine={false} tick={{ fill: '#64748b', fontSize: 12 }} />
          <YAxis tickLine={false} axisLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} tickFormatter={(v: number) => formatCompact(v)} width={48} />
          <Tooltip
            cursor={{ fill: '#eef2ff', radius: 8 }}
            formatter={(v) => formatMoney(Number(v))}
            contentStyle={{ borderRadius: 12, border: '1px solid #e2e8f0', boxShadow: '0 8px 24px rgba(15,23,42,.08)' }}
          />
          <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: 12, paddingTop: 8 }} />
          <Bar dataKey="gelir" name="Gelir" fill="#10b981" radius={[8, 8, 8, 8]} maxBarSize={26} />
          <Bar dataKey="gider" name="Gider" fill="#6366f1" radius={[8, 8, 8, 8]} maxBarSize={26} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
