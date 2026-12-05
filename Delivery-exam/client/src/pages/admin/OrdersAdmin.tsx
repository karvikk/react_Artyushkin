import { useState, useEffect } from 'react'
import { getOrders, updateOrder } from '../../api'
import type { Order, OrderStatus } from '../../types'
import { ORDER_STATUSES } from '../../types'

export default function OrdersAdmin() {
  const [orders, setOrders] = useState<Order[]>([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState<OrderStatus | 'all'>('all')
  const [expanded, setExpanded] = useState<number | null>(null)
  const [updating, setUpdating] = useState<number | null>(null)

  const load = () => {
    setLoading(true)
    getOrders()
      .then((data) => setOrders(data.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())))
      .catch(console.error)
      .finally(() => setLoading(false))
  }

  useEffect(() => { load() }, [])

  const changeStatus = async (order: Order, status: OrderStatus) => {
    setUpdating(order.id)
    try {
      const updated = await updateOrder(order.id, { ...order, status })
      setOrders((prev) => prev.map((o) => (o.id === order.id ? updated : o)))
    } catch (e) {
      alert('Ошибка обновления статуса')
      console.error(e)
    } finally {
      setUpdating(null)
    }
  }

  const filtered = filter === 'all' ? orders : orders.filter((o) => o.status === filter)

  if (loading) {
    return (
      <div className="flex justify-center py-20">
        <div className="animate-spin w-10 h-10 border-4 border-primary-500 border-t-transparent rounded-full" />
      </div>
    )
  }

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Заказы</h1>

      {/* Filters */}
      <div className="flex flex-wrap gap-2 mb-6">
        <button
          onClick={() => setFilter('all')}
          className={`px-3 py-1.5 rounded-full text-sm font-medium transition ${
            filter === 'all' ? 'bg-primary-500 text-white' : 'bg-white text-gray-600 border'
          }`}
        >
          Все ({orders.length})
        </button>
        {ORDER_STATUSES.map((s) => {
          const count = orders.filter((o) => o.status === s.value).length
          return (
            <button
              key={s.value}
              onClick={() => setFilter(s.value)}
              className={`px-3 py-1.5 rounded-full text-sm font-medium transition ${
                filter === s.value ? 'bg-primary-500 text-white' : 'bg-white text-gray-600 border'
              }`}
            >
              {s.label} ({count})
            </button>
          )
        })}
      </div>

      {filtered.length === 0 ? (
        <div className="card p-12 text-center text-gray-400">Заказов нет</div>
      ) : (
        <div className="space-y-3">
          {filtered.map((order) => {
            const st = ORDER_STATUSES.find((s) => s.value === order.status)
            const isOpen = expanded === order.id
            return (
              <div key={order.id} className="card overflow-hidden">
                <div
                  className="p-4 flex flex-wrap items-center gap-4 cursor-pointer hover:bg-gray-50"
                  onClick={() => setExpanded(isOpen ? null : order.id)}
                >
                  <span className="font-bold text-gray-400">#{order.id}</span>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium truncate">{order.customerName}</p>
                    <p className="text-xs text-gray-500 truncate">{order.company} · {order.office}</p>
                  </div>
                  <span className="font-bold text-primary-600">{order.total} ₽</span>
                  <span className={`text-xs px-2.5 py-1 rounded-full ${st?.color}`}>{st?.label}</span>
                  <span className="text-xs text-gray-400">
                    {new Date(order.createdAt).toLocaleString('ru')}
                  </span>
                  <span className="text-gray-400">{isOpen ? '▲' : '▼'}</span>
                </div>

                {isOpen && (
                  <div className="border-t px-4 py-4 bg-gray-50 space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                      <div>
                        <span className="text-gray-500">Телефон:</span> {order.phone}
                      </div>
                      <div>
                        <span className="text-gray-500">Email:</span> {order.email || '—'}
                      </div>
                      {order.comment && (
                        <div className="sm:col-span-2">
                          <span className="text-gray-500">Комментарий:</span> {order.comment}
                        </div>
                      )}
                    </div>

                    <div>
                      <p className="text-sm font-medium mb-2">Позиции:</p>
                      <div className="space-y-1">
                        {order.items.map((item, i) => (
                          <div key={i} className="text-sm flex justify-between bg-white rounded px-3 py-2">
                            <span>
                              {item.name} × {item.quantity}
                              <span className="text-gray-400 ml-2 text-xs">
                                ({item.deliveryDays.join(', ')})
                              </span>
                            </span>
                            <span className="font-medium">{item.price * item.quantity} ₽</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div>
                      <p className="text-sm font-medium mb-2">Изменить статус:</p>
                      <div className="flex flex-wrap gap-2">
                        {ORDER_STATUSES.map((s) => (
                          <button
                            key={s.value}
                            disabled={updating === order.id || order.status === s.value}
                            onClick={() => changeStatus(order, s.value)}
                            className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition ${
                              order.status === s.value
                                ? 'bg-primary-500 text-white border-primary-500'
                                : 'bg-white hover:border-primary-300'
                            } disabled:opacity-50`}
                          >
                            {s.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
