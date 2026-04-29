import { useEffect, useMemo, useState } from 'react'
import Modal from '../components/Modal'
import TransactionRow from '../components/TransactionRow'
import NewTransactionForm from '../forms/NewTransactionForm'
import { formatZmw } from '../lib/formatters'
import { supabase } from '../lib/supabaseClient'

function Transactions({ onToast }) {
  const [loading, setLoading] = useState(true)
  const [transactions, setTransactions] = useState([])
  const [loads, setLoads] = useState([])
  const [filter, setFilter] = useState('all')
  const [open, setOpen] = useState(false)

  const fetchData = async () => {
    setLoading(true)
    const [txRes, loadRes] = await Promise.all([
      supabase.from('transactions').select('*').order('transaction_date', { ascending: false }),
      supabase.from('loads').select('id, load_ref').order('created_at', { ascending: false }),
    ])
    setTransactions(txRes.data || [])
    setLoads(loadRes.data || [])
    setLoading(false)
  }

  useEffect(() => {
    fetchData()
  }, [])

  const shown = filter === 'all' ? transactions : transactions.filter((tx) => tx.type === filter)
  const summary = useMemo(() => {
    const start = new Date()
    start.setDate(1)
    const monthStart = start.toISOString().slice(0, 10)
    const monthTx = transactions.filter((tx) => tx.transaction_date >= monthStart)
    const income = monthTx.filter((tx) => tx.type === 'income').reduce((sum, tx) => sum + Number(tx.amount_zmw), 0)
    const expense = monthTx.filter((tx) => tx.type === 'expense').reduce((sum, tx) => sum + Number(tx.amount_zmw), 0)
    return { income, expense, net: income - expense }
  }, [transactions])

  return (
    <div>
      <h1 className="mb-3 text-xl font-bold">Transactions</h1>
      <div className="mb-3 grid grid-cols-3 gap-2 rounded-2xl bg-white p-3 shadow-sm">
        <div><p className="text-xs text-slate-500">Income</p><p className="font-semibold text-green-600">{formatZmw(summary.income)}</p></div>
        <div><p className="text-xs text-slate-500">Expenses</p><p className="font-semibold text-red-600">{formatZmw(summary.expense)}</p></div>
        <div><p className="text-xs text-slate-500">Net</p><p className="font-semibold">{formatZmw(summary.net)}</p></div>
      </div>
      <div className="mb-3 flex gap-2">
        {[['all', 'All'], ['income', 'Income'], ['expense', 'Expenses']].map(([v, label]) => (
          <button key={v} className={`h-10 rounded-full px-4 ${filter === v ? 'bg-[#0F6E56] text-white' : 'bg-white'}`} onClick={() => setFilter(v)}>{label}</button>
        ))}
      </div>
      {loading ? <div className="py-10 text-center text-slate-500">Loading transactions...</div> : null}
      {!loading && !shown.length ? <div className="rounded-2xl bg-white p-6 text-center text-slate-500">No transactions logged yet.</div> : null}
      <div className="space-y-2">{shown.map((tx) => <TransactionRow key={tx.id} tx={tx} />)}</div>
      <button className="fixed bottom-20 right-4 z-20 h-12 rounded-full bg-[#0F6E56] px-5 font-semibold text-white shadow-lg" onClick={() => setOpen(true)}>+ Log Transaction</button>
      <Modal open={open} title="New Transaction" onClose={() => setOpen(false)}>
        <NewTransactionForm loads={loads} onClose={() => setOpen(false)} onSaved={fetchData} onToast={onToast} />
      </Modal>
    </div>
  )
}

export default Transactions
