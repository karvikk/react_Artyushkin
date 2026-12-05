import type { Product, Category, Brand, Order, OrderStatus } from './types'

const BASE = '/api'

async function request<T>(url: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE}${url}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  })
  if (!res.ok) {
    throw new Error(`API error: ${res.status} ${res.statusText}`)
  }
  if (res.status === 204) return undefined as T
  return res.json()
}

// Products
export const getProducts = () => request<Product[]>('/products')
export const getProduct = (id: number) => request<Product>(`/products/${id}`)
export const createProduct = (data: Omit<Product, 'id'>) =>
  request<Product>('/products', { method: 'POST', body: JSON.stringify(data) })
export const updateProduct = (id: number, data: Partial<Product>) =>
  request<Product>(`/products/${id}`, { method: 'PUT', body: JSON.stringify(data) })
export const deleteProduct = (id: number) =>
  request<void>(`/products/${id}`, { method: 'DELETE' })

// Orders
export const getOrders = () => request<Order[]>('/orders')
export const createOrder = (data: Omit<Order, 'id'>) =>
  request<Order>('/orders', { method: 'POST', body: JSON.stringify(data) })
export const updateOrder = (id: number, data: Partial<Order>) =>
  request<Order>(`/orders/${id}`, { method: 'PUT', body: JSON.stringify(data) })
export const updateOrderStatus = (id: number, status: OrderStatus, order: Order) =>
  request<Order>(`/orders/${id}`, {
    method: 'PUT',
    body: JSON.stringify({ ...order, status }),
  })

// Categories
export const getCategories = () => request<Category[]>('/categories')
export const createCategory = (data: Omit<Category, 'id'>) =>
  request<Category>('/categories', { method: 'POST', body: JSON.stringify(data) })
export const updateCategory = (id: number, data: Partial<Category>) =>
  request<Category>(`/categories/${id}`, { method: 'PUT', body: JSON.stringify(data) })
export const deleteCategory = (id: number) =>
  request<void>(`/categories/${id}`, { method: 'DELETE' })

// Brands
export const getBrands = () => request<Brand[]>('/brands')
