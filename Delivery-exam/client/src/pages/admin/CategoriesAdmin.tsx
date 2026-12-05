import { useState, useEffect } from 'react'
import { getCategories, createCategory, updateCategory, deleteCategory } from '../../api'
import type { Category } from '../../types'

export default function CategoriesAdmin() {
  const [categories, setCategories] = useState<Category[]>([])
  const [loading, setLoading] = useState(true)
  const [editing, setEditing] = useState<Category | null>(null)
  const [form, setForm] = useState({ name: '', description: '' })
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  const load = () => {
    setLoading(true)
    getCategories()
      .then(setCategories)
      .catch(console.error)
      .finally(() => setLoading(false))
  }

  useEffect(() => { load() }, [])

  const startEdit = (cat: Category) => {
    setEditing(cat)
    setForm({ name: cat.name, description: cat.description })
    setError('')
  }

  const startNew = () => {
    setEditing(null)
    setForm({ name: '', description: '' })
    setError('')
  }

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.name.trim()) {
      setError('Укажите название')
      return
    }
    setSaving(true)
    setError('')
    try {
      if (editing) {
        await updateCategory(editing.id, { ...form, id: editing.id })
      } else {
        await createCategory(form)
      }
      setForm({ name: '', description: '' })
      setEditing(null)
      load()
    } catch (err) {
      setError('Ошибка сохранения')
      console.error(err)
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async (id: number) => {
    if (!confirm('Удалить категорию?')) return
    try {
      await deleteCategory(id)
      setCategories((prev) => prev.filter((c) => c.id !== id))
    } catch (err) {
      alert('Ошибка удаления')
      console.error(err)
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
    <div>
      <h1 className="text-2xl font-bold mb-6">Категории</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Form */}
        <div className="card p-5 h-fit">
          <h2 className="font-semibold mb-4">
            {editing ? 'Редактирование' : 'Новая категория'}
          </h2>
          <form onSubmit={handleSave} className="space-y-3">
            <div>
              <label className="block text-sm text-gray-600 mb-1">Название *</label>
              <input
                value={form.name}
                onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                className="input"
                placeholder="Например: Супы"
              />
            </div>
            <div>
              <label className="block text-sm text-gray-600 mb-1">Описание</label>
              <textarea
                value={form.description}
                onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))}
                className="input"
                rows={2}
              />
            </div>
            {error && <p className="text-red-500 text-xs">{error}</p>}
            <div className="flex gap-2">
              <button type="submit" disabled={saving} className="btn-primary text-sm">
                {saving ? '...' : editing ? 'Сохранить' : 'Добавить'}
              </button>
              {editing && (
                <button type="button" onClick={startNew} className="btn-secondary text-sm">
                  Отмена
                </button>
              )}
            </div>
          </form>
        </div>

        {/* List */}
        <div className="lg:col-span-2 card overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 text-left text-gray-500">
              <tr>
                <th className="px-4 py-3">ID</th>
                <th className="px-4 py-3">Название</th>
                <th className="px-4 py-3">Описание</th>
                <th className="px-4 py-3">Действия</th>
              </tr>
            </thead>
            <tbody>
              {categories.map((c) => (
                <tr key={c.id} className="border-t border-gray-100">
                  <td className="px-4 py-3 text-gray-400">{c.id}</td>
                  <td className="px-4 py-3 font-medium">{c.name}</td>
                  <td className="px-4 py-3 text-gray-500 max-w-[200px] truncate">{c.description}</td>
                  <td className="px-4 py-3">
                    <div className="flex gap-2">
                      <button onClick={() => startEdit(c)} className="text-primary-600 hover:underline text-xs">
                        Изменить
                      </button>
                      <button onClick={() => handleDelete(c.id)} className="text-red-500 hover:underline text-xs">
                        Удалить
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {categories.length === 0 && (
            <p className="text-center text-gray-400 py-12">Категорий нет</p>
          )}
        </div>
      </div>
    </div>
  )
}
