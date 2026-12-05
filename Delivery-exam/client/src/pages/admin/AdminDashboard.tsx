import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend,
} from 'recharts'
import { getProducts, getOrders, getCategories } from '../../api'
import type { Product, Order } from '../../types'
import { ORDER_STATUSES } from '../../types'

const COLORS = ['#3b82f6', '#eab308', '#a855f7', '#22c55e', '#ef4444']

export default function AdminDashboard() {
  const [products, setProducts] = useState<Product[]>([])
  const [orders, setOrders] = useState<Order[]>([])
  const [categoriesCount, setCategoriesCount] = useState(0)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([getProducts(), getOrders(), getCategories()])
      .then(([prods, ords, cats]) => {
        setProducts(prods)
        setOrders(ords)
        setCategoriesCount(cats.length)
      })
      .catch(console.error)
      .finally(() => setLoading(false))
  }, [])

  if (loading) {
    return (
      <div className="flex justify-center py-20">
        <div className="animate-spin w-10 h-10 border-4 border-primary-500 border-t-transparent rounded-full" />
      </div>
    )
  }

  const totalRevenue = orders
    .filter((o) => o.status !== 'cancelled')
    .reduce((s, o) => s + o.total, 0)

  const statusData = ORDER_STATUSES.map((s) => ({
    name: s.label,
    value: orders.filter((o) => o.status === s.value).length,
  })).filter((d) => d.value > 0)

  const categoryData = Array.from(
    products.reduce((map, p) => {
      map.set(p.category, (map.get(p.category) || 0) + 1)
      return map
    }, new Map<string, number>())
  ).map(([name, count]) => ({ name, count }))

  const recentOrders = [...orders]
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 5)

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Дашборд</h1>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {[
          { label: 'Товаров', value: products.length, color: 'text-blue-600', link: '/admin/products' },
          { label: 'Заказов', value: orders.length, color: 'text-green-600', link: '/admin/orders' },
          { label: 'Категорий', value: categoriesCount, color: 'text-purple-600', link: '/admin/categories' },
          { label: 'Выручка', value: `${totalRevenue.toLocaleString('ru')} ₽`, color: 'text-primary-600', link: '/admin/orders' },
        ].map((s) => (
          <Link key={s.label} to={s.link} className="card p-5 hover:shadow-md transition">
            <p className="text-sm text-gray-500">{s.label}</p>
            <p className={`text-2xl font-bold mt-1 ${s.color}`}>{s.value}</p>
          </Link>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <div className="card p-5">
          <h3 className="font-semibold mb-4">Товары по категориям</h3>
          {categoryData.length > 0 ? (
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={categoryData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                <YAxis allowDecimals={false} />
                <Tooltip />
                <Bar dataKey="count" fill="#f97316" radius={[4, 4, 0, 0]} name="Кол-во" />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <p className="text-gray-400 text-center py-16">Нет данных</p>
          )}
        </div>

        <div className="card p-5">
          <h3 className="font-semibold mb-4">Статусы заказов</h3>
          {statusData.length > 0 ? (
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={statusData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={90}
                  label={({ name, value }) => `${name}: ${value}`}
                >
                  {statusData.map((_, i) => (
                    <Cell key={i} fill={COLORS[i % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <p className="text-gray-400 text-center py-16">Нет заказов</p>
          )}
        </div>
      </div>

      {/* Recent orders */}
      <div className="card p-5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold">Последние заказы</h3>
          <Link to="/admin/orders" className="text-sm text-primary-600 hover:underline">
            Все заказы →
          </Link>
        </div>
        {recentOrders.length === 0 ? (
          <p className="text-gray-400 text-center py-8">Заказов пока нет</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-gray-500 border-b">
                  <th className="pb-2 pr-4">#</th>
                  <th className="pb-2 pr-4">Клиент</th>
                  <th className="pb-2 pr-4">Сумма</th>
                  <th className="pb-2 pr-4">Статус</th>
                  <th className="pb-2">Дата</th>
                </tr>
              </thead>
              <tbody>
                {recentOrders.map((o) => {
                  const st = ORDER_STATUSES.find((s) => s.value === o.status)
                  return (
                    <tr key={o.id} className="border-b border-gray-50">
                      <td className="py-2.5 pr-4">{o.id}</td>
                      <td className="py-2.5 pr-4">{o.customerName}</td>
                      <td className="py-2.5 pr-4 font-medium">{o.total} ₽</td>
                      <td className="py-2.5 pr-4">
                        <span className={`text-xs px-2 py-0.5 rounded-full ${st?.color}`}>
                          {st?.label}
                        </span>
                      </td>
                      <td className="py-2.5 text-gray-500">
                        {new Date(o.createdAt).toLocaleDateString('ru')}
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}
