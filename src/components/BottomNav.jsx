import { House, Package, Truck, Wallet } from 'lucide-react'
import { NavLink } from 'react-router-dom'

const tabs = [
  { to: '/dashboard', icon: House, label: 'Dashboard' },
  { to: '/loads', icon: Package, label: 'Loads' },
  { to: '/transactions', icon: Wallet, label: 'Transactions' },
  { to: '/drivers', icon: Truck, label: 'Drivers' },
]

function BottomNav() {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-30 mx-auto flex max-w-[480px] items-center justify-around border-t bg-white py-2">
      {tabs.map((tab) => {
        const Icon = tab.icon
        return (
          <NavLink
            key={tab.to}
            to={tab.to}
            className={({ isActive }) =>
              `flex min-h-11 flex-col items-center justify-center gap-1 px-2 text-xs ${isActive ? 'text-[#0F6E56]' : 'text-slate-500'}`
            }
          >
            <Icon size={18} />
            {tab.label}
          </NavLink>
        )
      })}
    </nav>
  )
}

export default BottomNav
