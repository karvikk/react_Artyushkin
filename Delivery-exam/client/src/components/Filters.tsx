interface Props {
  search: string
  setSearch: (v: string) => void
  category: string
  setCategory: (v: string) => void
  brand: string
  setBrand: (v: string) => void
  sort: string
  setSort: (v: string) => void
  categories: string[]
  brands: string[]
}

export default function Filters({
  search, setSearch,
  category, setCategory,
  brand, setBrand,
  sort, setSort,
  categories, brands,
}: Props) {
  return (
    <div className="card p-4 mb-6 space-y-4">
      <div>
        <input
          type="text"
          placeholder="Поиск по названию или описанию..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="input"
        />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div>
          <label className="block text-xs font-medium text-gray-500 mb-1">Категория</label>
          <select value={category} onChange={(e) => setCategory(e.target.value)} className="input">
            <option value="">Все категории</option>
            {categories.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-xs font-medium text-gray-500 mb-1">Бренд</label>
          <select value={brand} onChange={(e) => setBrand(e.target.value)} className="input">
            <option value="">Все бренды</option>
            {brands.map((b) => (
              <option key={b} value={b}>{b}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-xs font-medium text-gray-500 mb-1">Сортировка</label>
          <select value={sort} onChange={(e) => setSort(e.target.value)} className="input">
            <option value="default">По умолчанию</option>
            <option value="price-asc">Цена ↑</option>
            <option value="price-desc">Цена ↓</option>
            <option value="name">По названию</option>
            <option value="calories">По калориям</option>
          </select>
        </div>
      </div>
    </div>
  )
}
