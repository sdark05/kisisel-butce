interface Props {
  percent: number
  color: string
  size?: number
}

/** Basit SVG ilerleme halkası */
export default function ProgressRing({ percent, color, size = 76 }: Props) {
  const r = size / 2 - 7
  const c = 2 * Math.PI * r
  const p = Math.max(0, Math.min(100, percent))
  const center = size / 2
  return (
    <svg width={size} height={size} className="shrink-0" role="img" aria-label={`%${Math.round(p)} tamamlandı`}>
      <circle cx={center} cy={center} r={r} fill="none" stroke="#eef2f7" strokeWidth={8} />
      <circle
        cx={center}
        cy={center}
        r={r}
        fill="none"
        stroke={color}
        strokeWidth={8}
        strokeLinecap="round"
        strokeDasharray={c}
        strokeDashoffset={c - (p / 100) * c}
        transform={`rotate(-90 ${center} ${center})`}
        style={{ transition: 'stroke-dashoffset .5s ease' }}
      />
      <text x="50%" y="50%" dominantBaseline="central" textAnchor="middle" className="fill-slate-800 text-sm font-bold">
        %{Math.round(p)}
      </text>
    </svg>
  )
}
