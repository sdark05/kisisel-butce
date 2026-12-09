import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="flex flex-col items-center py-24 text-center">
      <p className="text-6xl font-extrabold text-indigo-600">404</p>
      <p className="mt-2 text-slate-600">Aradığın sayfa bulunamadı.</p>
      <Link to="/" className="btn-primary mt-6">Panele dön</Link>
    </div>
  )
}
