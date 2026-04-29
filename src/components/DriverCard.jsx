import StatusBadge from './StatusBadge'

function DriverCard({ driver }) {
  return (
    <div className="rounded-2xl bg-white p-4 shadow-sm">
      <div className="flex items-center justify-between">
        <p className="font-semibold">{driver.full_name}</p>
        <StatusBadge status={driver.status} />
      </div>
      <p className="mt-1 text-sm text-slate-600">{driver.license_number}</p>
      <p className="text-sm text-slate-600">{driver.phone}</p>
      {driver.current_load ? <p className="mt-2 text-xs text-blue-600">On load: {driver.current_load}</p> : null}
    </div>
  )
}

export default DriverCard
