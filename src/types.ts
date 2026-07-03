export type Page = 'welcome' | 'home' | 'order' | 'rewards' | 'game' | 'profile' | 'admin' | 'checkout' | 'orderstatus' | 'privacy' | 'treadmill'

export interface User {
  name: string
  phone: string
  stamps: number
  totalOrders: number
  points?: number
}

export interface CartItem {
  id: string
  name: string
  price: number
  qty: number
  customizations?: string
  image?: string
  imagePlaceholder?: string
}

export interface MenuItem {
  id: string
  name: string
  description: string
  price: number
  category: 'shawarma' | 'durum' | 'pita' | 'menu' | 'drikke' | 'tilbehor'
  popular?: boolean
  spicy?: boolean
  vegansk?: boolean
  imageUrl?: string
  imagePlaceholder: string
}

export interface LeaderboardEntry {
  rank: number
  name: string
  score: number
  isCurrentUser?: boolean
}

export interface Deal {
  id: string
  title: string
  description: string
  endsAt: Date
  active: boolean
}

export interface AppState {
  page: Page
  user: User | null
  cart: CartItem[]
  activeDeal: Deal | null
  monthlyChallengeDays: number
  gameHighscore: number
}
