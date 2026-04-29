import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import TransactionRow from '../components/TransactionRow'
import { formatDate, formatZmw } from '../lib/formatters'
import { supabase } from '../lib/supabaseClient'

function LoadDetail({ onToast }) {
  const { id } = useParams()
  const [load, setLoad] = useState(null)
  const [transactions, setTransactions] = useState([])
  const [loading, setLoading] = useState(true)

  const fetchData = async () => {
    setLoading(true)
    const [loadRes, txRes] = await Promise.all([
      supabase.from('loads').select('*, client:client_id(*), driver:driver_id(*), truck:truck_id(*)').eq('id', id).single(),
      supabase.from('transactions').select('*').eq('load_id', id).order('transaction_date', { ascending: false }),
    ])
    setLoad(loadRes.data)
    setTransactions(txRes.data || [])
    setLoading(false)
  }

  useEffect(() => {
    fetchData()
  }, [id])

  const updateStatus = async (status) => {
    const { error } = await supabase.from('loads').update({ status }).eq('id', id)
    if (error) return onToast('Something went wrong. Please try again.', 'error')
    if (status === 'delivered') {
      await Promise.all([
        supabase.from('drivers').update({ status: 'available' }).eq('id', load.driver_id),
        supabase.from('trucks').update({ status: 'available' }).eq('id', load.truck_id),
      ])
    }
    onToast('Load status updated')
    fetchData()
  }

  if (loading) return <div className="py-10 text-center text-slate-500">Loading load...</div>
  if (!load) return <div className="py-10 text-center text-slate-500">Load not found</div>

  return (
    <div className="space-y-3">
      <h1 className="text-xl font-bold">{load.load_ref}</h1>
      <div className="rounded-2xl bg-white p-4 text-sm shadow-sm">
        <p>{load.origin} → {load.destination}</p>
        <p>Amount: {formatZmw(load.amount_zmw)}</p>
        <p>Departure: {formatDate(load.departure_date)}</p>
        <p>Delivery: {formatDate(load.delivery_date)}</p>
        <p>Status: {load.status}</p>
        <p>Driver: {load.driver?.full_name}</p>
        <p>Truck: {load.truck?.plate_number}</p>
        <p>Client: {load.client?.company_name}</p>
        <p>Client phone: {load.client?.phone || '-'}</p>
      </div>
      <div className="flex gap-2">
        <button className="h-11 flex-1 rounded-lg bg-blue-600 text-white" onClick={() => updateStatus('in_transit')}>Mark as In Transit</button>
        <button className="h-11 flex-1 rounded-lg bg-green-600 text-white" onClick={() => updateStatus('delivered')}>Mark as Delivered</button>
      </div>
      <section>
        <h2 className="mb-2 font-semibold">Linked transactions</h2>
        {!transactions.length ? <p className="text-sm text-slate-500">No linked transactions.</p> : null}
        <div className="space-y-2">{transactions.map((tx) => <TransactionRow key={tx.id} tx={tx} />)}</div>
      </section>
    </div>
  )
}

export default LoadDetail
