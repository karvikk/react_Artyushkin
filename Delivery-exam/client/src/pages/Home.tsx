import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { getProducts } from '../api'
import type { Product } from '../types'
import ProductCard from '../components/ProductCard'

export default function Home() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getProducts()
      .then(setProducts)
      .catch(console.error)
      .finally(() => setLoading(false))
  }, [])

  const sets = products.filter((p) => p.isSet).slice(0, 4)
  const popular = products.filter((p) => !p.isSet).slice(0, 4)

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-24 text-center">
        <div className="animate-spin w-12 h-12 border-4 border-primary-500 border-t-transparent rounded-full mx-auto" />
        <p className="mt-4 text-gray-500">Загрузка меню...</p>
      </div>
    )
  }

  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-primary-500 to-primary-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          <div className="max-w-2xl">
            <h1 className="text-3xl md:text-5xl font-bold mb-4 leading-tight">
              Готовые обеды<br />прямо в ваш офис
            </h1>
            <p className="text-primary-100 text-lg mb-8">
              Комплексное питание для сотрудников. Выбирайте наборы, указывайте дни доставки и количество — мы привезём вовремя.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link to="/catalog" className="bg-white text-primary-600 font-semibold px-6 py-3 rounded-lg hover:bg-primary-50 transition">
                Смотреть меню
              </Link>
              <Link to="/checkout" className="border-2 border-white text-white font-semibold px-6 py-3 rounded-lg hover:bg-white/10 transition">
                Оформить заказ
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { icon: '📅', title: 'Дни доставки', text: 'Выбирайте нужные дни недели — Пн–Пт' },
            { icon: '📦', title: 'Наборы обедов', text: 'Комплексные рационы: суп + второе + салат' },
            { icon: '🏢', title: 'Для офисов', text: 'Доставка по адресу компании, удобное время' },
          ].map((f) => (
            <div key={f.title} className="card p-6 text-center">
              <div className="text-3xl mb-3">{f.icon}</div>
              <h3 className="font-semibold text-lg mb-1">{f.title}</h3>
              <p className="text-gray-500 text-sm">{f.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Sets */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold">Комплексные наборы</h2>
          <Link to="/catalog?category=Комплексные" className="text-primary-600 hover:underline text-sm font-medium">
            Все наборы →
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {sets.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      {/* Popular */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pb-16">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold">Популярные блюда</h2>
          <Link to="/catalog" className="text-primary-600 hover:underline text-sm font-medium">
            Весь каталог →
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {popular.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </div>
  )
}
