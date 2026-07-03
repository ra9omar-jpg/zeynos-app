import React, { useState, useCallback } from 'react'
import type { Page, User, CartItem } from './types'
import { StoreContext, loadUser, saveUser } from './store'
import BottomNav from './components/BottomNav'
import WelcomePage from './pages/WelcomePage'
import HomePage from './pages/HomePage'
import OrderPage from './pages/OrderPage'
import RewardsPage from './pages/RewardsPage'
import GamePage from './pages/GamePage'
import ProfilePage from './pages/ProfilePage'
import AdminPage from './pages/AdminPage'
import CheckoutPage from './pages/CheckoutPage'
import OrderStatusPage from './pages/OrderStatusPage'
import PrivacyPage from './pages/PrivacyPage'
import TreadmillPage from './pages/TreadmillPage'

const NAV_PAGES: Page[] = ['home', 'order', 'rewards', 'game', 'treadmill', 'profile']

export default function App() {
  const [page, setPageState] = useState<Page>(() => {
    const u = loadUser()
    return u ? 'home' : 'welcome'
  })
  const [user, setUserState] = useState<User | null>(loadUser)
  const [cart, setCart] = useState<CartItem[]>([])

  const setPage = useCallback((p: Page) => setPageState(p), [])

  const setUser = useCallback((u: User | null) => {
    setUserState(u)
    if (u && u.name !== 'Gest') saveUser(u)
    else if (!u) localStorage.removeItem('zeynos-user')
  }, [])

  const addToCart = useCallback((item: CartItem) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === item.id)
      if (existing) {
        return prev.map(i => i.id === item.id ? { ...i, qty: i.qty + 1 } : i)
      }
      return [...prev, item]
    })
  }, [])

  const removeFromCart = useCallback((id: string) => {
    setCart(prev => prev.filter(i => i.id !== id))
  }, [])

  const clearCart = useCallback(() => setCart([]), [])

  const cartTotal = useCallback(() => cart.reduce((s, i) => s + i.price * i.qty, 0), [cart])
  const cartCount = useCallback(() => cart.reduce((s, i) => s + i.qty, 0), [cart])

  const addStamp = useCallback(() => {
    setUserState(prev => {
      if (!prev) return prev
      const stamps = prev.stamps + 1 >= 9 ? 0 : prev.stamps + 1
      const updated = { ...prev, stamps, totalOrders: prev.totalOrders + 1 }
      saveUser(updated)
      return updated
    })
  }, [])

  const store = {
    page, setPage, user, setUser,
    cart, addToCart, removeFromCart, clearCart, cartTotal, cartCount,
    addStamp,
  }

  const showNav = NAV_PAGES.includes(page)

  return (
    <StoreContext.Provider value={store}>
      <div className="min-h-dvh bg-background text-on-background flex flex-col max-w-md mx-auto relative">
        {page === 'welcome' && <WelcomePage />}
        {page === 'home' && <HomePage />}
        {page === 'order' && <OrderPage />}
        {page === 'rewards' && <RewardsPage />}
        {page === 'game' && <GamePage />}
        {page === 'profile' && <ProfilePage />}
        {page === 'admin' && <AdminPage />}
        {page === 'checkout' && <CheckoutPage />}
        {page === 'orderstatus' && <OrderStatusPage />}
        {page === 'privacy' && <PrivacyPage />}
        {page === 'treadmill' && <TreadmillPage />}
        {showNav && <BottomNav />}
      </div>
    </StoreContext.Provider>
  )
}
