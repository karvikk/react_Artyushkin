import { useState, useEffect } from 'react'
import { useNavigate, useParams, Link } from 'react-router-dom'
import { getProduct, createProduct, updateProduct, getCategories, getBrands } from '../../api'
import type { Category, Brand } from '../../types'

const empty = {
  name: '',
  description: '',
  price: 0,
  category: '',
  brand: '',
  image: '',
  isSet: false,
  calories: 0,
  available: true,
}

export default function ProductForm() {
  const { id } = useParams()
  const isEdit = Boolean(id)
  const navigate = useNavigate()

  const [form, setForm] = useState(empty)
  const [categories, setCategories] = useState<Category[]>([])
  const [brands, setBrands] = useState<Brand[]>([])
  const [loading, setLoading] = useState(isEdit)
  const [saving, setSaving] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})

  useEffect(() => {
    getCategories().then(setCategories).catch(console.error)
    getBrands().then(setBrands).catch(console.error)

    if (isEdit && id) {
      getProduct(Number(id))
        .then((p) => setForm({
          name: p.name,
          description: p.description,
          price: p.price,
          category: p.category,
          brand: p.brand,
          image: p.image,
          isSet: p.isSet,
          calories: p.calories,
          available: p.available,
        }))
        .catch(console.error)
        .finally(() => setLoading(false))
    }
  }, [id, isEdit])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target
    const val = type === 'checkbox' ? (e.target as HTMLInputElement).checked
      : type === 'number' ? Number(value) : value
    setForm((prev) => ({ ...prev, [name]: val }))
    setErrors((prev) => ({ ...prev, [name]: '' }))
  }

  const validate = () => {
    const e: Record<string, string> = {}
    if (!form.name.trim()) e.name = 'Укажите название'
    if (!form.description.trim()) e.description = 'Укажите описание'
    if (form.price <= 0) e.price = 'Цена должна быть больше 0'
    if (!form.category) e.category = 'Выберите категорию'
    if (!form.brand) e.brand = 'Выберите бренд'
    if (!form.image.trim()) e.image = 'Укажите URL изображения'
    if (form.calories < 0) e.calories = 'Калории не могут быть отрицательными'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) return
    setSaving(true)
    try {
      if (isEdit && id) {
        await updateProduct(Number(id), { ...form, id: Number(id) })
      } else {
        await createProduct(form)
      }
      navigate('/admin/products')
    } catch (err) {
      alert('Ошибка сохранения')
      console.error(err)
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return (
      <div className="flex justify-center py-20">
        <div className="animate-spin w-10 h-10 border-4 border-primary-500 border-t-transparent rounded-full" />
      </div>
    )
  }

  return (
    <div className="max-w-2xl">
      <Link to="/admin/products" className="text-sm text-primary-600 hover:underline mb-4 inline-block">
        ← Назад к товарам
      </Link>
      <h1 className="text-2xl font-bold mb-6">
        {isEdit ? 'Редактирование товара' : 'Новый товар'}
      </h1>

      <form onSubmit={handleSubmit} className="card p-6 space-y-5">
        {/* Image preview */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">URL изображения *</label>
          <input name="image" value={form.image} onChange={handleChange} className="input" placeholder="https://..." />
          {errors.image && <p className="text-red-500 text-xs mt-1">{errors.image}</p>}
          {form.image && (
            <div className="mt-3 rounded-lg overflow-hidden bg-gray-100 w-full max-w-xs aspect-video">
              <img
                src={form.image}
                alt="Превью"
                className="w-full h-full object-cover"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = 'https://placehold.co/400x225/f97316/ffffff?text=Нет+изображения'
                }}
              />
            </div>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Название *</label>
          <input name="name" value={form.name} onChange={handleChange} className="input" />
          {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Описание *</label>
          <textarea name="description" value={form.description} onChange={handleChange} rows={3} className="input" />
          {errors.description && <p className="text-red-500 text-xs mt-1">{errors.description}</p>}
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Цена (₽) *</label>
            <input name="price" type="number" min="0" value={form.price} onChange={handleChange} className="input" />
            {errors.price && <p className="text-red-500 text-xs mt-1">{errors.price}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Калории</label>
            <input name="calories" type="number" min="0" value={form.calories} onChange={handleChange} className="input" />
            {errors.calories && <p className="text-red-500 text-xs mt-1">{errors.calories}</p>}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Категория *</label>
            <select name="category" value={form.category} onChange={handleChange} className="input">
              <option value="">Выберите...</option>
              {categories.map((c) => (
                <option key={c.id} value={c.name}>{c.name}</option>
              ))}
            </select>
            {errors.category && <p className="text-red-500 text-xs mt-1">{errors.category}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Бренд *</label>
            <select name="brand" value={form.brand} onChange={handleChange} className="input">
              <option value="">Выберите...</option>
              {brands.map((b) => (
                <option key={b.id} value={b.name}>{b.name}</option>
              ))}
            </select>
            {errors.brand && <p className="text-red-500 text-xs mt-1">{errors.brand}</p>}
          </div>
        </div>

        <div className="flex gap-6">
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="checkbox" name="isSet" checked={form.isSet} onChange={handleChange} className="w-4 h-4 accent-primary-500" />
            <span className="text-sm">Комплексный набор</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="checkbox" name="available" checked={form.available} onChange={handleChange} className="w-4 h-4 accent-primary-500" />
            <span className="text-sm">В наличии</span>
          </label>
        </div>

        <div className="flex gap-3 pt-2">
          <button type="submit" disabled={saving} className="btn-primary">
            {saving ? 'Сохранение...' : isEdit ? 'Сохранить' : 'Добавить'}
          </button>
          <Link to="/admin/products" className="btn-secondary">
            Отмена
          </Link>
        </div>
      </form>
    </div>
  )
}
