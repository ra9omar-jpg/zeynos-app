import { createContext, useContext } from 'react'
import type { Page, User, CartItem } from './types'

export interface StoreState {
  page: Page
  setPage: (p: Page) => void
  user: User | null
  setUser: (u: User | null) => void
  cart: CartItem[]
  addToCart: (item: CartItem) => void
  removeFromCart: (id: string) => void
  clearCart: () => void
  cartTotal: () => number
  cartCount: () => number
  addStamp: () => void
}

export const StoreContext = createContext<StoreState | null>(null)

export function useStore(): StoreState {
  const ctx = useContext(StoreContext)
  if (!ctx) throw new Error('useStore must be used inside StoreProvider')
  return ctx
}

export function loadUser(): User | null {
  try {
    const raw = localStorage.getItem('zeynos-user')
    return raw ? (JSON.parse(raw) as User) : null
  } catch {
    return null
  }
}

export function saveUser(u: User): void {
  localStorage.setItem('zeynos-user', JSON.stringify(u))
}
