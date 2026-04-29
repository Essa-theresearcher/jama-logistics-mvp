import { useEffect, useState } from 'react'
import LoadCard from '../components/LoadCard'
import MetricCard from '../components/MetricCard'
import TransactionRow from '../components/TransactionRow'
import { formatZmw } from '../lib/formatters'
import { supabase } from '../lib/supabaseClient'

function Dashboard() {
  const [loading, setLoading] = useState(true)
  const [metrics, setMetrics] = useState({ active: 0, delivered: 0, income: 0, expenses: 0 })
  const [recentLoads, setRecentLoads] = useState([])
  const [recentTransactions, setRecentTransactions] = useState([])

  useEffect(() => {
    const loadData = async () => {
      const monthStart = new Date()
      monthStart.setDate(1)
      const start = monthStart.toISOString().slice(0, 10)

      const [loadsRes, txRes] = await Promise.all([
        supabase.from('loads').select('id, status, created_at, amount_zmw, load_ref, origin, destination, departure_date, client:client_id(company_name), driver:driver_id(full_name), truck:truck_id(plate_number)').order('created_at', { ascending: false }),
        supabase.from('transactions').select('*').order('transaction_date', { ascending: false }),
      ])

      const loads = loadsRes.data || []
      const txs = txRes.data || []
      const monthTx = txs.filter((tx) => tx.transaction_date >= start)
      const income = monthTx.filter((tx) => tx.type === 'income').reduce((sum, tx) => sum + Number(tx.amount_zmw), 0)
      const expenses = monthTx.filter((tx) => tx.type === 'expense').reduce((sum, tx) => sum + Number(tx.amount_zmw), 0)
      setMetrics({
        active: loads.filter((item) => ['pending', 'in_transit'].includes(item.status)).length,
        delivered: loads.filter((item) => item.status === 'delivered' && item.created_at >= start).length,
        income,
        expenses,
      })
      setRecentLoads(loads.slice(0, 5))
      setRecentTransactions(txs.slice(0, 5))
      setLoading(false)
    }
    loadData()
  }, [])

  if (loading) return <div className="py-10 text-center text-slate-500">Loading dashboard...</div>
  const net = metrics.income - metrics.expenses

  return (
    <div>
      <h1 className="mb-3 text-xl font-bold">Dashboard</h1>
      <div className="grid grid-cols-2 gap-3">
        <MetricCard label="Active loads" value={metrics.active} />
        <MetricCard label="Delivered this month" value={metrics.delivered} />
        <MetricCard label="Income this month" value={formatZmw(metrics.income)} />
        <MetricCard label="Expenses this month" value={formatZmw(metrics.expenses)} />
      </div>
      <div className="mt-3">
        <MetricCard label="Net profit" value={formatZmw(net)} accent={net >= 0 ? 'text-green-600' : 'text-red-600'} />
      </div>

      <section className="mt-5">
        <h2 className="mb-2 font-semibold">Recent loads</h2>
        <div className="space-y-2">{recentLoads.map((load) => <LoadCard key={load.id} load={load} />)}</div>
      </section>

      <section className="mt-5">
        <h2 className="mb-2 font-semibold">Recent transactions</h2>
        <div className="space-y-2">{recentTransactions.map((tx) => <TransactionRow key={tx.id} tx={tx} />)}</div>
      </section>
    </div>
  )
}

export default Dashboard
