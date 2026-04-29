import { useState } from 'react'
import { supabase } from '../lib/supabaseClient'

function Login({ onToast }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)

  const onSubmit = async (event) => {
    event.preventDefault()
    if (!email || !password) return onToast('Please fill in all required fields', 'error')
    setLoading(true)
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    setLoading(false)
    if (error) return onToast('Something went wrong. Please try again.', 'error')
    onToast('Logged in successfully')
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4">
      <form onSubmit={onSubmit} className="w-full max-w-[390px] rounded-2xl bg-white p-5 shadow-sm">
        <h1 className="text-xl font-bold text-[#0F6E56]">Jama Logistics</h1>
        <p className="mb-4 text-sm text-slate-500">Sign in to continue</p>
        <input className="mb-3 h-11 w-full rounded-lg border px-3" type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
        <input className="mb-4 h-11 w-full rounded-lg border px-3" type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
        <button disabled={loading} className="h-11 w-full rounded-lg bg-[#0F6E56] text-white">{loading ? 'Signing in...' : 'Login'}</button>
      </form>
    </div>
  )
}

export default Login
