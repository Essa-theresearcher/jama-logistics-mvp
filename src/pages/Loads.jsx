import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import LoadCard from '../components/LoadCard'
import Modal from '../components/Modal'
import NewLoadForm from '../forms/NewLoadForm'
import { supabase } from '../lib/supabaseClient'

function Loads({ onToast }) {
  const [loads, setLoads] = useState([])
  const [clients, setClients] = useState([])
  const [drivers, setDrivers] = useState([])
  const [trucks, setTrucks] = useState([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('all')
  const [open, setOpen] = useState(false)
  const navigate = useNavigate()

  const fetchData = async () => {
    setLoading(true)
    const [loadsRes, clientsRes, driversRes, trucksRes] = await Promise.all([
      supabase.from('loads').select('*, client:client_id(company_name), driver:driver_id(full_name), truck:truck_id(plate_number)').order('created_at', { ascending: false }),
      supabase.from('clients').select('*').order('company_name'),
      supabase.from('drivers').select('*').order('full_name'),
      supabase.from('trucks').select('*').order('plate_number'),
    ])
    setLoads(loadsRes.data || [])
    setClients(clientsRes.data || [])
    setDrivers(driversRes.data || [])
    setTrucks(trucksRes.data || [])
    setLoading(false)
  }

  useEffect(() => {
    fetchData()
  }, [])

  const filtered = filter === 'all' ? loads : loads.filter((load) => load.status === filter)

  return (
    <div>
      <h1 className="mb-3 text-xl font-bold">Loads</h1>
      <div className="mb-3 flex gap-2 overflow-auto">
        {[
          ['all', 'All'],
          ['pending', 'Pending'],
          ['in_transit', 'In Transit'],
          ['delivered', 'Delivered'],
        ].map(([value, label]) => (
          <button key={value} className={`h-10 rounded-full px-4 ${filter === value ? 'bg-[#0F6E56] text-white' : 'bg-white'}`} onClick={() => setFilter(value)}>
            {label}
          </button>
        ))}
      </div>
      {loading ? <div className="py-10 text-center text-slate-500">Loading loads...</div> : null}
      {!loading && !filtered.length ? <div className="rounded-2xl bg-white p-6 text-center text-slate-500">No loads yet. Tap + to add your first load.</div> : null}
      <div className="space-y-2">
        {filtered.map((load) => (
          <LoadCard key={load.id} load={load} onClick={() => navigate(`/loads/${load.id}`)} />
        ))}
      </div>
      <button className="fixed bottom-20 right-4 z-20 h-12 rounded-full bg-[#0F6E56] px-5 font-semibold text-white shadow-lg" onClick={() => setOpen(true)}>+ New Load</button>
      <Modal open={open} title="New Load" onClose={() => setOpen(false)}>
        <NewLoadForm clients={clients} drivers={drivers} trucks={trucks} onClose={() => setOpen(false)} onSaved={fetchData} onToast={onToast} />
      </Modal>
    </div>
  )
}

export default Loads
