import { useState } from 'react'
import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import Button from '../components/Button'

const navItems = [
  { to: '/clientes', label: 'Clientes', icon: '👥', roles: ['administrador', 'mecanico'] },
  { to: '/dashboard', label: 'Dashboard', icon: '📊', roles: ['administrador'] },
]

export default function AppLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  const visibleNav = navItems.filter((item) =>
    item.roles.includes(user?.rol)
  )

  return (
    <div className="flex min-h-screen bg-surface-900">
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/50 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-64 flex-col border-r border-surface-700 bg-surface-800 transition-transform lg:static lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex items-center gap-2 border-b border-surface-700 px-5 py-5">
          <span className="text-2xl">🔧</span>
          <span className="font-display text-xl font-bold text-accent-500">TallerPro</span>
        </div>

        <nav className="flex-1 space-y-1 p-3">
          {visibleNav.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={() => setSidebarOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition ${
                  isActive
                    ? 'bg-accent-500/15 text-accent-400'
                    : 'text-gray-400 hover:bg-surface-700 hover:text-gray-200'
                }`
              }
            >
              <span>{item.icon}</span>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="border-t border-surface-700 p-4">
          <p className="truncate text-sm font-medium text-gray-200">{user?.nombre}</p>
          <p className="truncate text-xs capitalize text-gray-500">{user?.rol}</p>
          <Button variant="ghost" size="sm" className="mt-3 w-full" onClick={handleLogout}>
            Cerrar sesión
          </Button>
        </div>
      </aside>

      <div className="flex flex-1 flex-col lg:ml-0">
        <header className="sticky top-0 z-20 flex items-center gap-4 border-b border-surface-700 bg-surface-900/95 px-4 py-3 backdrop-blur lg:px-6">
          <button
            type="button"
            className="rounded-lg p-2 text-gray-400 hover:bg-surface-800 lg:hidden"
            onClick={() => setSidebarOpen(true)}
            aria-label="Abrir menú"
          >
            ☰
          </button>
          <p className="font-display text-lg font-semibold text-gray-300 lg:hidden">
            TallerPro
          </p>
        </header>
        <main className="flex-1 p-4 lg:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
