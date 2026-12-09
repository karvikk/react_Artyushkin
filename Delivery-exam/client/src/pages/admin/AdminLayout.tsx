import { useEffect } from 'react'
import { Outlet, NavLink, useNavigate, Link } from 'react-router-dom'

const navItems = [
  { to: '/admin/dashboard', label: 'Дашборд', icon: '📊' },
  { to: '/admin/products', label: 'Товары', icon: '🍱' },
  { to: '/admin/categories', label: 'Категории', icon: '📁' },
  { to: '/admin/orders', label: 'Заказы', icon: '📦' },
]

export default function AdminLayout() {
  const navigate = useNavigate()

  useEffect(() => {
    if (sessionStorage.getItem('adminAuth') !== 'true') {
      navigate('/admin')
    }
  }, [navigate])

  const logout = () => {
    sessionStorage.removeItem('adminAuth')
    navigate('/admin')
  }

  return (
    <div className="min-h-screen bg-gray-100 flex">
      {/* Sidebar */}
      <aside className="w-56 bg-gray-900 text-white flex flex-col shrink-0">
        <div className="p-4 border-b border-gray-700">
          <Link to="/" className="flex items-center gap-2">
            <span className="text-xl">🍱</span>
            <span className="font-bold">OfficeLunch</span>
          </Link>
          <p className="text-xs text-gray-400 mt-1">Админ-панель</p>
        </div>

        <nav className="flex-1 p-3 space-y-1">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm transition ${
                  isActive
                    ? 'bg-primary-600 text-white'
                    : 'text-gray-300 hover:bg-gray-800'
                }`
              }
            >
              <span>{item.icon}</span>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="p-3 border-t border-gray-700 space-y-1">
          <Link
            to="/catalog"
            className="block w-full text-left px-3 py-2 text-sm text-gray-400 hover:text-white transition"
          >
            ← В каталог
          </Link>
          <button
            onClick={logout}
            className="w-full text-left px-3 py-2 text-sm text-gray-400 hover:text-white transition"
          >
            Выйти
          </button>
        </div>
      </aside>

      {/* Content */}
      <main className="flex-1 overflow-auto">
        <div className="p-6 md:p-8">
          <Outlet />
        </div>
      </main>
    </div>
  )
}
