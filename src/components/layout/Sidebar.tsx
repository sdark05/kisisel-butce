import { NavLink } from 'react-router-dom'
import { ArrowLeftRight, LayoutDashboard, PieChart, Settings, Target, Wallet, X } from 'lucide-react'

const LINKS = [
  { to: '/', label: 'Panel', icon: LayoutDashboard, end: true },
  { to: '/islemler', label: 'Gelir & Giderler', icon: ArrowLeftRight },
  { to: '/butce', label: 'Bütçe Limitleri', icon: PieChart },
  { to: '/hedefler', label: 'Birikim Hedefleri', icon: Target },
  { to: '/ayarlar', label: 'Ayarlar', icon: Settings },
]

interface Props {
  open: boolean
  onClose: () => void
}

export default function Sidebar({ open, onClose }: Props) {
  return (
    <>
      {/* Mobil karartma */}
      {open && <div className="fixed inset-0 z-30 bg-slate-900/40 lg:hidden" onClick={onClose} />}

      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-64 flex-col border-r border-slate-200 bg-white px-4 py-6 transition-transform lg:sticky lg:top-0 lg:h-screen lg:translate-x-0 ${
          open ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="mb-8 flex items-center justify-between px-2">
          <div className="flex items-center gap-2.5">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-lg shadow-indigo-600/30">
              <Wallet size={20} />
            </span>
            <div>
              <p className="text-lg font-extrabold leading-none tracking-tight text-slate-900">Cüzdanım</p>
              <p className="text-[11px] text-slate-500">Kişisel Bütçe</p>
            </div>
          </div>
          <button onClick={onClose} className="icon-btn lg:hidden" aria-label="Menüyü kapat">
            <X size={20} />
          </button>
        </div>

        <p className="mb-2 px-3 text-xs font-semibold uppercase tracking-wider text-slate-400">Menü</p>
        <nav className="space-y-1">
          {LINKS.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${
                  isActive ? 'bg-indigo-50 text-indigo-700' : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                }`
              }
            >
              <Icon size={18} />
              {label}
            </NavLink>
          ))}
        </nav>

        <div className="mt-auto rounded-2xl border border-indigo-100 bg-linear-to-br from-indigo-50 to-violet-50 p-4">
          <p className="text-sm font-semibold text-indigo-700">💡 İpucu</p>
          <p className="mt-1 text-xs leading-relaxed text-slate-600">
            50/30/20 kuralı: gelirin %50'si ihtiyaçlara, %30'u isteklere, %20'si birikime.
          </p>
        </div>
      </aside>
    </>
  )
}
