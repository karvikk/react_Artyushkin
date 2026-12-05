import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { getProduct } from '../api'
import type { Product } from '../types'
import { useCart } from '../context/CartContext'
import { WEEK_DAYS } from '../types'

export default function ProductPage() {
  const { id } = useParams()
  const [product, setProduct] = useState<Product | null>(null)
  const [loading, setLoading] = useState(true)
  const [quantity, setQuantity] = useState(1)
  const [days, setDays] = useState<string[]>([...WEEK_DAYS])
  const [added, setAdded] = useState(false)
  const { addToCart } = useCart()

  useEffect(() => {
    if (!id) return
    getProduct(Number(id))
      .then(setProduct)
      .catch(console.error)
      .finally(() => setLoading(false))
  }, [id])

  const toggleDay = (day: string) => {
    setDays((prev) =>
      prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day]
    )
  }

  const handleAdd = () => {
    if (!product || days.length === 0) return
    addToCart(product, quantity, days)
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-24 text-center">
        <div className="animate-spin w-12 h-12 border-4 border-primary-500 border-t-transparent rounded-full mx-auto" />
      </div>
    )
  }

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-24 text-center">
        <p className="text-gray-500 mb-4">Товар не найден</p>
        <Link to="/catalog" className="btn-primary inline-block">В каталог</Link>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Link to="/catalog" className="text-sm text-primary-600 hover:underline mb-4 inline-block">
        ← Назад в каталог
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="rounded-xl overflow-hidden bg-gray-100 aspect-[4/3]">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover"
            onError={(e) => {
              const t = e.target as HTMLImageElement
              t.src = `https://placehold.co/600x400/f97316/ffffff?text=${encodeURIComponent(product.name.slice(0, 20))}`
            }}
          />
        </div>

        <div>
          <p className="text-sm text-gray-400 mb-1">{product.brand} · {product.category}</p>
          <h1 className="text-2xl md:text-3xl font-bold mb-2">{product.name}</h1>
          {product.isSet && (
            <span className="inline-block bg-primary-100 text-primary-700 text-xs font-medium px-2.5 py-1 rounded-full mb-3">
              Комплексный набор
            </span>
          )}
          <p className="text-gray-600 mb-4 leading-relaxed">{product.description}</p>

          <div className="flex items-baseline gap-4 mb-6">
            <span className="text-3xl font-bold text-primary-600">{product.price} ₽</span>
            <span className="text-gray-400">{product.calories} ккал</span>
          </div>

          {/* Quantity */}
          <div className="mb-5">
            <label className="block text-sm font-medium text-gray-700 mb-2">Количество порций</label>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="w-10 h-10 rounded-lg border border-gray-300 flex items-center justify-center hover:bg-gray-50 text-lg"
              >
                −
              </button>
              <span className="w-12 text-center font-semibold text-lg">{quantity}</span>
              <button
                onClick={() => setQuantity((q) => q + 1)}
                className="w-10 h-10 rounded-lg border border-gray-300 flex items-center justify-center hover:bg-gray-50 text-lg"
              >
                +
              </button>
            </div>
          </div>

          {/* Delivery days */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">Дни доставки</label>
            <div className="flex flex-wrap gap-2">
              {WEEK_DAYS.map((day) => (
                <button
                  key={day}
                  onClick={() => toggleDay(day)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium border transition ${
                    days.includes(day)
                      ? 'bg-primary-500 text-white border-primary-500'
                      : 'bg-white text-gray-600 border-gray-300 hover:border-primary-300'
                  }`}
                >
                  {day}
                </button>
              ))}
            </div>
            {days.length === 0 && (
              <p className="text-red-500 text-xs mt-1">Выберите хотя бы один день</p>
            )}
          </div>

          <button
            onClick={handleAdd}
            disabled={!product.available || days.length === 0}
            className="btn-primary w-full py-3 text-base"
          >
            {added ? '✓ Добавлено в корзину' : `В корзину — ${product.price * quantity} ₽`}
          </button>
        </div>
      </div>
    </div>
  )
}
