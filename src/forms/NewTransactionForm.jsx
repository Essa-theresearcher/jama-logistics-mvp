import { useMemo, useState } from 'react'
import { supabase } from '../lib/supabaseClient'

const incomeCategories = ['client_payment', 'other']
const expenseCategories = ['fuel', 'border_fee', 'driver_allowance', 'maintenance', 'toll', 'other']

function NewTransactionForm({ loads, onClose, onSaved, onToast }) {
  const [form, setForm] = useState({
    type: 'income',
    category: 'client_payment',
    description: '',
    amount_zmw: '',
    payment_method: 'mobile_money',
    load_id: '',
    transaction_date: new Date().toISOString().slice(0, 10),
  })
  const [saving, setSaving] = useState(false)
  const categories = useMemo(() => (form.type === 'income' ? incomeCategories : expenseCategories), [form.type])

  const onSubmit = async (event) => {
    event.preventDefault()
    if (!form.description || !form.amount_zmw) return onToast('Please fill in all required fields', 'error')
    setSaving(true)
    const payload = { ...form, amount_zmw: Number(form.amount_zmw), load_id: form.load_id || null }
    const { error } = await supabase.from('transactions').insert(payload)
    setSaving(false)
    if (error) return onToast('Something went wrong. Please try again.', 'error')
    onToast('Transaction saved successfully')
    onSaved()
    onClose()
  }

  return (
    <form onSubmit={onSubmit} className="space-y-3">
      <select className="h-11 w-full rounded-lg border px-3" value={form.type} onChange={(e) => setForm((v) => ({ ...v, type: e.target.value, category: e.target.value === 'income' ? 'client_payment' : 'fuel' }))}>
        <option value="income">Income</option>
        <option value="expense">Expense</option>
      </select>
      <select className="h-11 w-full rounded-lg border px-3" value={form.category} onChange={(e) => setForm((v) => ({ ...v, category: e.target.value }))}>
        {categories.map((cat) => <option key={cat} value={cat}>{cat}</option>)}
      </select>
      <input className="h-11 w-full rounded-lg border px-3" placeholder="Description *" value={form.description} onChange={(e) => setForm((v) => ({ ...v, description: e.target.value }))} />
      <input className="h-11 w-full rounded-lg border px-3" type="number" placeholder="Amount (ZMW) *" value={form.amount_zmw} onChange={(e) => setForm((v) => ({ ...v, amount_zmw: e.target.value }))} />
      <select className="h-11 w-full rounded-lg border px-3" value={form.payment_method} onChange={(e) => setForm((v) => ({ ...v, payment_method: e.target.value }))}>
        <option value="mobile_money">Mobile Money</option>
        <option value="cash">Cash</option>
        <option value="bank_transfer">Bank Transfer</option>
      </select>
      <select className="h-11 w-full rounded-lg border px-3" value={form.load_id} onChange={(e) => setForm((v) => ({ ...v, load_id: e.target.value }))}>
        <option value="">Link to load (optional)</option>
        {loads.map((load) => <option key={load.id} value={load.id}>{load.load_ref}</option>)}
      </select>
      <input className="h-11 w-full rounded-lg border px-3" type="date" value={form.transaction_date} onChange={(e) => setForm((v) => ({ ...v, transaction_date: e.target.value }))} />
      <div className="sticky bottom-0 flex gap-2 bg-white pt-2">
        <button type="button" onClick={onClose} className="h-11 flex-1 rounded-lg border">Cancel</button>
        <button disabled={saving} className="h-11 flex-1 rounded-lg bg-[#0F6E56] text-white">{saving ? 'Saving...' : 'Save'}</button>
      </div>
    </form>
  )
}

export default NewTransactionForm
