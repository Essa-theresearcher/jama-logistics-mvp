import { useEffect, useState } from 'react'
import { BrowserRouter, Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import BottomNav from './components/BottomNav'
import Dashboard from './pages/Dashboard'
import Drivers from './pages/Drivers'
import LoadDetail from './pages/LoadDetail'
import Loads from './pages/Loads'
import Login from './pages/Login'
import Transactions from './pages/Transactions'
import { supabase } from './lib/supabaseClient'
import Toast from './components/Toast'

function ProtectedLayout({ session, onToast }) {
  const location = useLocation()
  const hideNav = location.pathname === '/login'

  return (
    <div className="mx-auto min-h-screen max-w-[480px] bg-slate-50 pb-24">
      <main className="px-4 pt-4">
        <Routes>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard" element={<Dashboard onToast={onToast} />} />
          <Route path="/loads" element={<Loads onToast={onToast} />} />
          <Route path="/loads/:id" element={<LoadDetail onToast={onToast} />} />
          <Route path="/transactions" element={<Transactions onToast={onToast} />} />
          <Route path="/drivers" element={<Drivers onToast={onToast} />} />
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </main>
      {!hideNav && session ? <BottomNav /> : null}
    </div>
  )
}

function AppShell() {
  const navigate = useNavigate()
  const [session, setSession] = useState(null)
  const [authLoading, setAuthLoading] = useState(true)
  const [toast, setToast] = useState({ show: false, message: '', type: 'success' })

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session)
      setAuthLoading(false)
    })

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession)
      if (!nextSession) {
        navigate('/login')
      }
    })

    return () => subscription.unsubscribe()
  }, [navigate])

  const onToast = (message, type = 'success') => {
    setToast({ show: true, message, type })
    window.setTimeout(() => {
      setToast({ show: false, message: '', type: 'success' })
    }, 3000)
  }

  if (authLoading) {
    return <div className="flex min-h-screen items-center justify-center text-slate-600">Loading...</div>
  }

  return (
    <>
      <Routes>
        <Route
          path="/login"
          element={session ? <Navigate to="/dashboard" replace /> : <Login onToast={onToast} />}
        />
        <Route
          path="/*"
          element={session ? <ProtectedLayout session={session} onToast={onToast} /> : <Navigate to="/login" replace />}
        />
      </Routes>
      <Toast show={toast.show} type={toast.type} message={toast.message} />
    </>
  )
}

function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  )
}

export default App
