import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'

const ADMIN_USER = 'admin'
const ADMIN_PASS = 'admin123'

export default function AdminLogin() {
  const [login, setLogin] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (login === ADMIN_USER && password === ADMIN_PASS) {
      sessionStorage.setItem('adminAuth', 'true')
      navigate('/admin/dashboard')
    } else {
      setError('Неверный логин или пароль')
    }
  }

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4">
      <div className="card p-8 w-full max-w-md">
        <div className="text-center mb-6">
          <span className="text-4xl">🍱</span>
          <h1 className="text-xl font-bold mt-2">Админ-панель</h1>
          <p className="text-sm text-gray-500">OfficeLunch</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Логин</label>
            <input
              type="text"
              value={login}
              onChange={(e) => setLogin(e.target.value)}
              className="input"
              placeholder="admin"
              autoFocus
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Пароль</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="input"
              placeholder="••••••••"
            />
          </div>

          {error && <p className="text-red-500 text-sm">{error}</p>}

          <button type="submit" className="btn-primary w-full py-2.5">
            Войти
          </button>
        </form>

        <p className="text-xs text-gray-400 text-center mt-4">
          Логин: admin · Пароль: admin123
        </p>

        <div className="mt-6 text-center">
          <Link to="/catalog" className="text-sm text-primary-600 hover:underline">
            ← Вернуться в каталог
          </Link>
        </div>
      </div>
    </div>
  )
}
