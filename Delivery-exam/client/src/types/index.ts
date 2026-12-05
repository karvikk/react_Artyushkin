export interface Product {
  id: number
  name: string
  description: string
  price: number
  category: string
  brand: string
  image: string
  isSet: boolean
  calories: number
  available: boolean
}

export interface Category {
  id: number
  name: string
  description: string
}

export interface Brand {
  id: number
  name: string
  description: string
}

export interface CartItem extends Product {
  quantity: number
  deliveryDays: string[]
}

export interface OrderItem {
  productId: number
  name: string
  price: number
  quantity: number
  deliveryDays: string[]
}

export type OrderStatus = 'new' | 'processing' | 'delivering' | 'completed' | 'cancelled'

export interface Order {
  id: number
  customerName: string
  company: string
  office: string
  phone: string
  email: string
  items: OrderItem[]
  total: number
  status: OrderStatus
  createdAt: string
  comment: string
}

export const ORDER_STATUSES: { value: OrderStatus; label: string; color: string }[] = [
  { value: 'new', label: 'Новый', color: 'bg-blue-100 text-blue-800' },
  { value: 'processing', label: 'В обработке', color: 'bg-yellow-100 text-yellow-800' },
  { value: 'delivering', label: 'Доставляется', color: 'bg-purple-100 text-purple-800' },
  { value: 'completed', label: 'Выполнен', color: 'bg-green-100 text-green-800' },
  { value: 'cancelled', label: 'Отменён', color: 'bg-red-100 text-red-800' },
]

export const WEEK_DAYS = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт'] as const
