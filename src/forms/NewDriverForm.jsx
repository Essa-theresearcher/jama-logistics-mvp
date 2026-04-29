import { useState } from 'react'
import { supabase } from '../lib/supabaseClient'

function NewDriverForm({ trucks, onClose, onSaved, onToast }) {
  const [form, setForm] = useState({ full_name: '', license_number: '', phone: '', truck_id: '' })
  const [saving, setSaving] = useState(false)

  const onSubmit = async (event) => {
    event.preventDefault()
    if (!form.full_name || !form.phone) return onToast('Please fill in all required fields', 'error')

    setSaving(true)
    const { error } = await supabase.from('drivers').insert({ full_name: form.full_name, license_number: form.license_number, phone: form.phone })
    if (!error && form.truck_id) {
      await supabase.from('trucks').update({ status: 'on_route' }).eq('id', form.truck_id)
    }
    setSaving(false)
    if (error) return onToast('Something went wrong. Please try again.', 'error')
    onToast('Driver saved successfully')
    onSaved()
    onClose()
  }

  return (
    <form onSubmit={onSubmit} className="space-y-3">
      <input className="h-11 w-full rounded-lg border px-3" placeholder="Full name *" value={form.full_name} onChange={(e) => setForm((v) => ({ ...v, full_name: e.target.value }))} />
      <input className="h-11 w-full rounded-lg border px-3" placeholder="License number" value={form.license_number} onChange={(e) => setForm((v) => ({ ...v, license_number: e.target.value }))} />
      <input className="h-11 w-full rounded-lg border px-3" placeholder="Phone number *" value={form.phone} onChange={(e) => setForm((v) => ({ ...v, phone: e.target.value }))} />
      <select className="h-11 w-full rounded-lg border px-3" value={form.truck_id} onChange={(e) => setForm((v) => ({ ...v, truck_id: e.target.value }))}>
        <option value="">Assign truck (optional)</option>
        {trucks.filter((truck) => truck.status === 'available').map((truck) => (
          <option key={truck.id} value={truck.id}>{truck.plate_number}</option>
        ))}
      </select>
      <div className="sticky bottom-0 flex gap-2 bg-white pt-2">
        <button type="button" onClick={onClose} className="h-11 flex-1 rounded-lg border">Cancel</button>
        <button disabled={saving} className="h-11 flex-1 rounded-lg bg-[#0F6E56] text-white">{saving ? 'Saving...' : 'Save'}</button>
      </div>
    </form>
  )
}

export default NewDriverForm
