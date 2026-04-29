import { useEffect, useState } from 'react'
import DriverCard from '../components/DriverCard'
import Modal from '../components/Modal'
import NewDriverForm from '../forms/NewDriverForm'
import { supabase } from '../lib/supabaseClient'

function Drivers({ onToast }) {
  const [drivers, setDrivers] = useState([])
  const [trucks, setTrucks] = useState([])
  const [loading, setLoading] = useState(true)
  const [open, setOpen] = useState(false)

  const fetchData = async () => {
    setLoading(true)
    const [driversRes, trucksRes] = await Promise.all([
      supabase.from('drivers').select('*, loads!loads_driver_id_fkey(load_ref,status)').order('created_at', { ascending: false }),
      supabase.from('trucks').select('*').order('plate_number'),
    ])

    const normalized = (driversRes.data || []).map((driver) => ({
      ...driver,
      current_load: driver.loads?.find((load) => load.status === 'in_transit')?.load_ref,
    }))
    setDrivers(normalized)
    setTrucks(trucksRes.data || [])
    setLoading(false)
  }

  useEffect(() => {
    fetchData()
  }, [])

  return (
    <div>
      <h1 className="mb-3 text-xl font-bold">Drivers</h1>
      {loading ? <div className="py-10 text-center text-slate-500">Loading drivers...</div> : null}
      {!loading && !drivers.length ? <div className="rounded-2xl bg-white p-6 text-center text-slate-500">No drivers added yet.</div> : null}
      <div className="space-y-2">{drivers.map((driver) => <DriverCard key={driver.id} driver={driver} />)}</div>
      <button className="fixed bottom-20 right-4 z-20 h-12 rounded-full bg-[#0F6E56] px-5 font-semibold text-white shadow-lg" onClick={() => setOpen(true)}>+ Add Driver</button>
      <Modal open={open} title="New Driver" onClose={() => setOpen(false)}>
        <NewDriverForm trucks={trucks} onClose={() => setOpen(false)} onSaved={fetchData} onToast={onToast} />
      </Modal>
    </div>
  )
}

export default Drivers
