import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import type { Product } from '../types'

interface Props {
  product: Product
}

export default function ProductCard({ product }: Props) {
  const { addToCart } = useCart()

  const handleAdd = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    addToCart(product, 1)
  }

  return (
    <Link
      to={`/product/${product.id}`}
      className="card overflow-hidden hover:shadow-md transition-shadow duration-200 flex flex-col group"
    >
      <div className="relative h-48 overflow-hidden bg-gray-100">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          loading="lazy"
          onError={(e) => {
            const target = e.target as HTMLImageElement
            target.src = `https://placehold.co/600x400/f97316/ffffff?text=${encodeURIComponent(product.name.slice(0, 20))}`
          }}
        />
        {product.isSet && (
          <span className="absolute top-2 left-2 bg-primary-500 text-white text-xs px-2.5 py-1 rounded-full font-medium shadow">
            Набор
          </span>
        )}
        {!product.available && (
          <span className="absolute top-2 right-2 bg-red-500 text-white text-xs px-2.5 py-1 rounded-full font-medium">
            Нет в наличии
          </span>
        )}
      </div>
      <div className="p-4 flex flex-col flex-1">
        <p className="text-xs text-gray-400 mb-1">{product.brand} · {product.category}</p>
        <h3 className="font-semibold text-gray-900 line-clamp-2 mb-1 group-hover:text-primary-600 transition-colors">
          {product.name}
        </h3>
        <p className="text-sm text-gray-500 line-clamp-2 mb-3 flex-1">{product.description}</p>
        <div className="flex items-center justify-between mt-auto">
          <div>
            <span className="text-lg font-bold text-primary-600">{product.price} ₽</span>
            <span className="text-xs text-gray-400 ml-2">{product.calories} ккал</span>
          </div>
          <button
            onClick={handleAdd}
            disabled={!product.available}
            className="btn-primary text-sm py-1.5 px-3"
          >
            В корзину
          </button>
        </div>
      </div>
    </Link>
  )
}
