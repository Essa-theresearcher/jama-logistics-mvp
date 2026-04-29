const colorMap = {
  pending: 'bg-amber-100 text-amber-700',
  in_transit: 'bg-blue-100 text-blue-700',
  delivered: 'bg-green-100 text-green-700',
  cancelled: 'bg-red-100 text-red-700',
  available: 'bg-green-100 text-green-700',
  standby: 'bg-slate-200 text-slate-700',
  on_route: 'bg-blue-100 text-blue-700',
  maintenance: 'bg-orange-100 text-orange-700',
}

function StatusBadge({ status }) {
  return (
    <span className={`rounded-full px-2 py-1 text-xs font-semibold ${colorMap[status] || 'bg-slate-100 text-slate-700'}`}>
      {String(status || '').replace('_', ' ')}
    </span>
  )
}

export default StatusBadge
