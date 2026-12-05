import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { createOrder } from '../api'
import { WEEK_DAYS } from '../types'
import type { OrderItem } from '../types'

export default function Checkout() {
  const { cart, total, updateQuantity, updateDeliveryDays, removeFromCart, clearCart } = useCart()
  const navigate = useNavigate()
  const [submitting, setSubmitting] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState('')

  const [form, setForm] = useState({
    customerName: '',
    company: '',
    office: '',
    phone: '',
    email: '',
    comment: '',
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const toggleDay = (productId: number, day: string, current: string[]) => {
    const next = current.includes(day)
      ? current.filter((d) => d !== day)
      : [...current, day]
    updateDeliveryDays(productId, next)
  }

  const validate = () => {
    if (!form.customerName.trim()) return 'Укажите ФИО'
    if (!form.company.trim()) return 'Укажите компанию'
    if (!form.office.trim()) return 'Укажите адрес офиса'
    if (!form.phone.trim()) return 'Укажите телефон'
    if (cart.length === 0) return 'Корзина пуста'
    if (cart.some((i) => i.deliveryDays.length === 0)) return 'Укажите дни доставки для всех позиций'
    return ''
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const err = validate()
    if (err) {
      setError(err)
      return
    }
    setError('')
    setSubmitting(true)

    const items: OrderItem[] = cart.map((item) => ({
      productId: item.id,
      name: item.name,
      price: item.price,
      quantity: item.quantity,
      deliveryDays: item.deliveryDays,
    }))

    try {
      await createOrder({
        customerName: form.customerName,
        company: form.company,
        office: form.office,
        phone: form.phone,
        email: form.email,
        items,
        total,
        status: 'new',
        createdAt: new Date().toISOString(),
        comment: form.comment,
      })
      clearCart()
      setSuccess(true)
    } catch (e) {
      setError('Ошибка при отправке заказа. Попробуйте ещё раз.')
      console.error(e)
    } finally {
      setSubmitting(false)
    }
  }

  if (success) {
    return (
      <div className="max-w-lg mx-auto px-4 py-24 text-center">
        <div className="text-5xl mb-4">✅</div>
        <h1 className="text-2xl font-bold mb-2">Заказ оформлен!</h1>
        <p className="text-gray-500 mb-6">
          Мы свяжемся с вами для подтверждения. Спасибо за заказ!
        </p>
        <Link to="/" className="btn-primary inline-block">
          На главную
        </Link>
      </div>
    )
  }

  if (cart.length === 0) {
    return (
      <div className="max-w-lg mx-auto px-4 py-24 text-center">
        <div className="text-5xl mb-4">🛒</div>
        <h1 className="text-2xl font-bold mb-2">Корзина пуста</h1>
        <p className="text-gray-500 mb-6">Добавьте блюда из каталога</p>
        <Link to="/catalog" className="btn-primary inline-block">
          Перейти в каталог
        </Link>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-2xl md:text-3xl font-bold mb-8">Оформление заказа</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Cart items */}
        <div className="lg:col-span-2 space-y-4">
          {cart.map((item) => (
            <div key={item.id} className="card p-4">
              <div className="flex gap-4">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-20 h-20 rounded-lg object-cover shrink-0"
                  onError={(e) => {
                    const t = e.target as HTMLImageElement
                    t.src = `https://placehold.co/80x80/f97316/ffffff?text=🍱`
                  }}
                />
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between gap-2">
                    <h3 className="font-semibold truncate">{item.name}</h3>
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="text-gray-400 hover:text-red-500 text-sm shrink-0"
                    >
                      ✕
                    </button>
                  </div>
                  <p className="text-sm text-gray-500">{item.price} ₽ × {item.quantity} = {item.price * item.quantity} ₽</p>

                  <div className="flex items-center gap-2 mt-2">
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="w-7 h-7 rounded border text-sm hover:bg-gray-50"
                    >
                      −
                    </button>
                    <span className="w-8 text-center text-sm font-medium">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="w-7 h-7 rounded border text-sm hover:bg-gray-50"
                    >
                      +
                    </button>
                  </div>

                  <div className="flex flex-wrap gap-1.5 mt-3">
                    {WEEK_DAYS.map((day) => (
                      <button
                        key={day}
                        onClick={() => toggleDay(item.id, day, item.deliveryDays)}
                        className={`px-2.5 py-1 rounded text-xs font-medium border transition ${
                          item.deliveryDays.includes(day)
                            ? 'bg-primary-500 text-white border-primary-500'
                            : 'bg-white text-gray-500 border-gray-300'
                        }`}
                      >
                        {day}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Form */}
        <div>
          <form onSubmit={handleSubmit} className="card p-6 sticky top-24 space-y-4">
            <h2 className="font-bold text-lg">Данные для доставки</h2>

            {[
              { name: 'customerName', label: 'ФИО *', placeholder: 'Иван Иванов' },
              { name: 'company', label: 'Компания *', placeholder: 'ООО Ромашка' },
              { name: 'office', label: 'Адрес офиса *', placeholder: 'ул. Ленина 1, оф. 101' },
              { name: 'phone', label: 'Телефон *', placeholder: '+7 (999) 000-00-00' },
              { name: 'email', label: 'Email', placeholder: 'mail@company.ru' },
            ].map((f) => (
              <div key={f.name}>
                <label className="block text-sm font-medium text-gray-700 mb-1">{f.label}</label>
                <input
                  name={f.name}
                  value={(form as any)[f.name]}
                  onChange={handleChange}
                  placeholder={f.placeholder}
                  className="input"
                />
              </div>
            ))}

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Комментарий</label>
              <textarea
                name="comment"
                value={form.comment}
                onChange={handleChange}
                rows={2}
                placeholder="Время доставки, пожелания..."
                className="input"
              />
            </div>

            <div className="border-t pt-4">
              <div className="flex justify-between text-lg font-bold mb-4">
                <span>Итого</span>
                <span className="text-primary-600">{total} ₽</span>
              </div>

              {error && <p className="text-red-500 text-sm mb-3">{error}</p>}

              <button type="submit" disabled={submitting} className="btn-primary w-full py-3">
                {submitting ? 'Отправка...' : 'Оформить заказ'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}
