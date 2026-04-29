import { useState } from 'react'
import { supabase } from '../lib/supabaseClient'

function NewLoadForm({ clients, drivers, trucks, onClose, onSaved, onToast }) {
  const [form, setForm] = useState({
    client_id: '',
    origin: '',
    destination: '',
    driver_id: '',
    truck_id: '',
    cargo_type: '',
    amount_zmw: '',
    departure_date: '',
    notes: '',
  })
  const [saving, setSaving] = useState(false)
  const [newClient, setNewClient] = useState({ company_name: '', contact_name: '', phone: '', country: 'Zambia' })
  const activeDrivers = drivers.filter((driver) => ['available', 'standby'].includes(driver.status))
  const activeTrucks = trucks.filter((truck) => truck.status === 'available')

  const onSubmit = async (event) => {
    event.preventDefault()
    if (!form.client_id || !form.origin || !form.destination || !form.driver_id || !form.truck_id || !form.amount_zmw) {
      return onToast('Please fill in all required fields', 'error')
    }

    setSaving(true)
    let clientId = form.client_id
    if (clientId === '__new__') {
      if (!newClient.company_name) {
        setSaving(false)
        return onToast('Please fill in all required fields', 'error')
      }
      const { data: createdClient, error: clientError } = await supabase.from('clients').insert(newClient).select('id').single()
      if (clientError) {
        setSaving(false)
        return onToast('Something went wrong. Please try again.', 'error')
      }
      clientId = createdClient.id
    }

    const year = new Date().getFullYear()
    const { data: latestLoad } = await supabase
      .from('loads')
      .select('load_ref')
      .ilike('load_ref', `JL-${year}-%`)
      .order('created_at', { ascending: false })
      .limit(1)
      .maybeSingle()
    const nextNum = latestLoad?.load_ref ? Number(latestLoad.load_ref.split('-')[2]) + 1 : 1
    const load_ref = `JL-${year}-${String(nextNum).padStart(3, '0')}`

    const { data: created, error } = await supabase
      .from('loads')
      .insert({ ...form, client_id: clientId, amount_zmw: Number(form.amount_zmw), load_ref, status: 'pending' })
      .select('id')
      .single()

    if (!error && created) {
      await Promise.all([
        supabase.from('drivers').update({ status: 'on_route' }).eq('id', form.driver_id),
        supabase.from('trucks').update({ status: 'on_route' }).eq('id', form.truck_id),
      ])
    }
    setSaving(false)
    if (error) return onToast('Something went wrong. Please try again.', 'error')
    onToast('Load saved successfully')
    onSaved()
    onClose()
  }

  return (
    <form onSubmit={onSubmit} className="space-y-3">
      <select className="h-11 w-full rounded-lg border px-3" value={form.client_id} onChange={(e) => setForm((v) => ({ ...v, client_id: e.target.value }))}>
        <option value="">Client *</option>
        {clients.map((client) => <option key={client.id} value={client.id}>{client.company_name}</option>)}
        <option value="__new__">+ Add new client</option>
      </select>
      {form.client_id === '__new__' ? (
        <div className="rounded-xl border border-slate-200 p-3">
          <input className="mb-2 h-11 w-full rounded-lg border px-3" placeholder="Client company name *" value={newClient.company_name} onChange={(e) => setNewClient((v) => ({ ...v, company_name: e.target.value }))} />
          <input className="mb-2 h-11 w-full rounded-lg border px-3" placeholder="Contact name" value={newClient.contact_name} onChange={(e) => setNewClient((v) => ({ ...v, contact_name: e.target.value }))} />
          <input className="mb-2 h-11 w-full rounded-lg border px-3" placeholder="Phone" value={newClient.phone} onChange={(e) => setNewClient((v) => ({ ...v, phone: e.target.value }))} />
          <input className="h-11 w-full rounded-lg border px-3" placeholder="Country" value={newClient.country} onChange={(e) => setNewClient((v) => ({ ...v, country: e.target.value }))} />
        </div>
      ) : null}
      <input className="h-11 w-full rounded-lg border px-3" placeholder="Origin *" value={form.origin} onChange={(e) => setForm((v) => ({ ...v, origin: e.target.value }))} />
      <input className="h-11 w-full rounded-lg border px-3" placeholder="Destination *" value={form.destination} onChange={(e) => setForm((v) => ({ ...v, destination: e.target.value }))} />
      <select className="h-11 w-full rounded-lg border px-3" value={form.driver_id} onChange={(e) => setForm((v) => ({ ...v, driver_id: e.target.value }))}>
        <option value="">Driver *</option>
        {activeDrivers.map((driver) => <option key={driver.id} value={driver.id}>{driver.full_name}</option>)}
      </select>
      <select className="h-11 w-full rounded-lg border px-3" value={form.truck_id} onChange={(e) => setForm((v) => ({ ...v, truck_id: e.target.value }))}>
        <option value="">Truck *</option>
        {activeTrucks.map((truck) => <option key={truck.id} value={truck.id}>{truck.plate_number}</option>)}
      </select>
      <input className="h-11 w-full rounded-lg border px-3" placeholder="Cargo type" value={form.cargo_type} onChange={(e) => setForm((v) => ({ ...v, cargo_type: e.target.value }))} />
      <input className="h-11 w-full rounded-lg border px-3" type="number" placeholder="Amount (ZMW) *" value={form.amount_zmw} onChange={(e) => setForm((v) => ({ ...v, amount_zmw: e.target.value }))} />
      <input className="h-11 w-full rounded-lg border px-3" type="date" value={form.departure_date} onChange={(e) => setForm((v) => ({ ...v, departure_date: e.target.value }))} />
      <textarea className="w-full rounded-lg border p-3" rows={3} placeholder="Notes" value={form.notes} onChange={(e) => setForm((v) => ({ ...v, notes: e.target.value }))} />
      <div className="sticky bottom-0 flex gap-2 bg-white pt-2">
        <button type="button" onClick={onClose} className="h-11 flex-1 rounded-lg border">Cancel</button>
        <button disabled={saving} className="h-11 flex-1 rounded-lg bg-[#0F6E56] text-white">{saving ? 'Saving...' : 'Save'}</button>
      </div>
    </form>
  )
}

export default NewLoadForm
