import { formatDate, formatZmw } from '../lib/formatters'
import StatusBadge from './StatusBadge'

function LoadCard({ load, onClick }) {
  return (
    <button onClick={onClick} className="w-full rounded-2xl bg-white p-4 text-left shadow-sm">
      <div className="flex items-center justify-between">
        <p className="font-semibold">{load.load_ref}</p>
        <StatusBadge status={load.status} />
      </div>
      <p className="mt-1 text-sm text-slate-700">
        {load.origin} → {load.destination}
      </p>
      <p className="mt-2 text-xs text-slate-500">
        {load.client?.company_name || 'No client'} • {load.driver?.full_name || 'No driver'} • {load.truck?.plate_number || 'No truck'}
      </p>
      <div className="mt-2 flex items-center justify-between text-sm">
        <span className="font-semibold text-[#0F6E56]">{formatZmw(load.amount_zmw)}</span>
        <span className="text-slate-500">{formatDate(load.departure_date)}</span>
      </div>
    </button>
  )
}

export default LoadCard
