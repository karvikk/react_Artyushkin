import { Link, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { useCart } from '../context/CartContext'

export default function Header() {
  const { itemsCount } = useCart()
  const [search, setSearch] = useState('')
  const navigate = useNavigate()

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (search.trim()) {
      navigate(`/search?q=${encodeURIComponent(search.trim())}`)
    }
  }

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-4">
          <Link to="/" className="flex items-center gap-2 shrink-0">
            <span className="text-2xl">🍱</span>
            <span className="text-xl font-bold text-primary-600 hidden sm:block">OfficeLunch</span>
          </Link>

          <form onSubmit={handleSearch} className="flex-1 max-w-md">
            <div className="relative">
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Поиск блюд..."
                className="w-full pl-4 pr-10 py-2 border border-gray-200 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
              <button type="submit" className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-primary-500">
                🔍
              </button>
            </div>
          </form>

          <nav className="flex items-center gap-3 sm:gap-5 shrink-0">
            <Link to="/catalog" className="text-gray-600 hover:text-primary-600 font-medium text-sm hidden sm:block">
              Каталог
            </Link>
            <Link to="/checkout" className="relative flex items-center gap-1.5 text-gray-600 hover:text-primary-600 font-medium text-sm">
              <span>🛒</span>
              <span className="hidden sm:inline">Корзина</span>
              {itemsCount > 0 && (
                <span className="absolute -top-2 -right-3 bg-primary-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
                  {itemsCount}
                </span>
              )}
            </Link>
            <Link to="/admin" className="text-xs text-gray-400 hover:text-gray-600">
              Админ
            </Link>
          </nav>
        </div>
      </div>
    </header>
  )
}
