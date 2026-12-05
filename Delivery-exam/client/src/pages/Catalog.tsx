import { useState, useEffect, useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { getProducts, getCategories, getBrands } from '../api'
import type { Product, Category, Brand } from '../types'
import ProductCard from '../components/ProductCard'
import Filters from '../components/Filters'

export default function Catalog() {
  const [searchParams] = useSearchParams()
  const [products, setProducts] = useState<Product[]>([])
  const [categories, setCategories] = useState<Category[]>([])
  const [brands, setBrands] = useState<Brand[]>([])
  const [loading, setLoading] = useState(true)

  const [search, setSearch] = useState('')
  const [category, setCategory] = useState(searchParams.get('category') || '')
  const [brand, setBrand] = useState(searchParams.get('brand') || '')
  const [sort, setSort] = useState('default')

  useEffect(() => {
    Promise.all([getProducts(), getCategories(), getBrands()])
      .then(([prods, cats, brs]) => {
        setProducts(prods)
        setCategories(cats)
        setBrands(brs)
      })
      .catch(console.error)
      .finally(() => setLoading(false))
  }, [])

  const filtered = useMemo(() => {
    let list = products.filter((p) => {
      const q = search.toLowerCase()
      const matchSearch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
      const matchCat = !category || p.category === category
      const matchBrand = !brand || p.brand === brand
      return matchSearch && matchCat && matchBrand
    })

    switch (sort) {
      case 'price-asc':
        list = [...list].sort((a, b) => a.price - b.price)
        break
      case 'price-desc':
        list = [...list].sort((a, b) => b.price - a.price)
        break
      case 'name':
        list = [...list].sort((a, b) => a.name.localeCompare(b.name, 'ru'))
        break
      case 'calories':
        list = [...list].sort((a, b) => a.calories - b.calories)
        break
    }
    return list
  }, [products, search, category, brand, sort])

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-24 text-center">
        <div className="animate-spin w-12 h-12 border-4 border-primary-500 border-t-transparent rounded-full mx-auto" />
        <p className="mt-4 text-gray-500">Загрузка каталога...</p>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-2xl md:text-3xl font-bold mb-6">Каталог меню</h1>

      <Filters
        search={search}
        setSearch={setSearch}
        category={category}
        setCategory={setCategory}
        brand={brand}
        setBrand={setBrand}
        sort={sort}
        setSort={setSort}
        categories={categories.map((c) => c.name)}
        brands={brands.map((b) => b.name)}
      />

      <p className="text-sm text-gray-500 mb-4">
        Найдено: <strong>{filtered.length}</strong> позиций
      </p>

      {filtered.length === 0 ? (
        <div className="card p-12 text-center text-gray-500">
          Ничего не найдено. Попробуйте изменить фильтры.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {filtered.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </div>
  )
}
