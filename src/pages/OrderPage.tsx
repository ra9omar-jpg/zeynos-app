import { useState } from 'react'
import TopBar from '../components/TopBar'
import CartDrawer from '../components/CartDrawer'
import { menuItems } from '../data/menu'
import { useStore } from '../store'
import type { MenuItem } from '../types'

type Category = MenuItem['category']

const CATEGORY_LABELS: Record<Category, string> = {
  shawarma: 'Shawarma',
  durum: 'Durum',
  pita: 'Pita',
  menu: 'Menuer',
  drikke: 'Drikke',
  tilbehor: 'Tilbehør',
}

const CATEGORIES = Object.keys(CATEGORY_LABELS) as Category[]

function getImageGradient(imagePlaceholder: string): string {
  const key = imagePlaceholder.toLowerCase()
  if (key.includes('shawarma')) return 'linear-gradient(145deg, #8B3A0F 0%, #D4680A 50%, #F4A261 100%)'
  if (key.includes('durum')) return 'linear-gradient(145deg, #7A3008 0%, #C45010 60%, #E07840 100%)'
  if (key.includes('pita')) return 'linear-gradient(145deg, #6B3010 0%, #B05020 60%, #D08040 100%)'
  if (key.includes('ayran') || key.includes('drikke')) return 'linear-gradient(145deg, #1A3A5C 0%, #2A6A9A 60%, #4A9AC0 100%)'
  if (key.includes('fritter') || key.includes('tilbehor')) return 'linear-gradient(145deg, #4A6A10 0%, #7AAA20 60%, #A8CC40 100%)'
  if (key.includes('cola')) return 'linear-gradient(145deg, #1A1A2A 0%, #2A2A4A 60%, #404070 100%)'
  if (key.includes('kylling')) return 'linear-gradient(145deg, #8A7010 0%, #C0A020 60%, #E8C850 100%)'
  if (key.includes('falafel')) return 'linear-gradient(145deg, #3A5A10 0%, #5A8A18 60%, #80B030 100%)'
  return 'linear-gradient(145deg, #6B3010 0%, #C45010 100%)'
}

export default function OrderPage() {
  const { addToCart, setPage } = useStore()
  const [activeCategory, setActiveCategory] = useState<Category>('shawarma')
  const [showToast, setShowToast] = useState(false)
  const [cartOpen, setCartOpen] = useState(false)

  const filtered = menuItems.filter((item) => item.category === activeCategory)

  function handleAddToCart(item: MenuItem) {
    addToCart({
      id: item.id,
      name: item.name,
      price: item.price,
      qty: 1,
      imagePlaceholder: item.imagePlaceholder,
    })
    setShowToast(true)
    setTimeout(() => setShowToast(false), 1500)
  }

  return (
    <div className="flex flex-col min-h-screen" style={{ backgroundColor: '#FAF8F5' }}>
      <TopBar showCart onCartClick={() => setCartOpen(true)} />

      {/* Category filter tabs */}
      <div className="flex gap-2 px-5 pt-4 pb-2 overflow-x-auto hide-scrollbar">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className="whitespace-nowrap px-4 py-2 font-label text-[12px] uppercase tracking-wider transition-colors rounded-full"
            style={
              activeCategory === cat
                ? { backgroundColor: '#E63946', color: '#FFFFFF' }
                : { backgroundColor: '#FFFFFF', border: '1px solid rgba(0,0,0,0.1)', color: '#78716C' }
            }
          >
            {CATEGORY_LABELS[cat]}
          </button>
        ))}
      </div>

      {/* Pickup time bar */}
      <div
        className="rounded-xl p-3 mx-5 mt-3 mb-4 flex items-center justify-between"
        style={{
          backgroundColor: '#FFFFFF',
          border: '1px solid rgba(0,0,0,0.08)',
          boxShadow: '0 1px 6px rgba(0,0,0,0.05)',
        }}
      >
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-[20px]" style={{ color: '#F4A261' }}>
            schedule
          </span>
          <span className="font-body text-[14px]" style={{ color: '#1C1917' }}>Klar om 15–20 min</span>
        </div>
        <button className="font-label text-[13px]" style={{ color: '#E63946' }}>
          Ændre
        </button>
      </div>

      {/* Product cards */}
      <div className="pb-32">
        {filtered.map((item) => (
          <div
            key={item.id}
            className="rounded-[24px] overflow-hidden mx-5 mb-4"
            style={{
              backgroundColor: '#FFFFFF',
              border: '1px solid rgba(0,0,0,0.08)',
              boxShadow: '0 1px 6px rgba(0,0,0,0.05)',
            }}
          >
            {/* Image */}
            <div
              className="h-44 flex items-center justify-center relative overflow-hidden"
              style={{ background: getImageGradient(item.imagePlaceholder) }}
            >
              {item.imageUrl ? (
                <img
                  src={item.imageUrl}
                  alt={item.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <span style={{ fontSize: 18, fontWeight: 700, color: 'rgba(255,255,255,0.85)' }}>
                  {item.imagePlaceholder}
                </span>
              )}

              {item.popular && (
                <span
                  className="absolute top-3 right-3 text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-full text-white"
                  style={{ backgroundColor: '#E63946' }}
                >
                  Populær
                </span>
              )}

              <div className="absolute bottom-3 left-3 flex gap-2">
                {item.spicy && (
                  <span
                    className="text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-full text-white"
                    style={{ backgroundColor: '#F4860A' }}
                  >
                    Stærk
                  </span>
                )}
                {item.vegansk && (
                  <span
                    className="text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-full text-white"
                    style={{ backgroundColor: '#2E7D32' }}
                  >
                    Vegansk
                  </span>
                )}
              </div>
            </div>

            {/* Card content */}
            <div className="p-4">
              <h3
                className="font-bold mb-1"
                style={{ fontFamily: 'Montserrat, sans-serif', fontSize: '18px', color: '#1C1917' }}
              >
                {item.name}
              </h3>
              <p
                className="mb-3 leading-snug"
                style={{ fontFamily: 'Inter, sans-serif', fontSize: '14px', color: '#78716C' }}
              >
                {item.description}
              </p>

              <div className="flex items-center justify-between">
                <span
                  className="font-semibold"
                  style={{ fontFamily: 'Montserrat, sans-serif', fontSize: '18px', color: '#F4A261' }}
                >
                  {item.price} kr
                </span>
                <button
                  onClick={() => handleAddToCart(item)}
                  className="px-4 py-2 rounded-full text-white font-label text-[13px] uppercase tracking-wider transition-transform active:scale-95"
                  style={{ backgroundColor: '#E63946' }}
                >
                  Laeg i kurv
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        onCheckout={() => { setCartOpen(false); setPage('checkout') }}
      />

      {/* Toast */}
      <div
        className="fixed left-1/2 -translate-x-1/2 flex items-center gap-2 px-5 py-3 rounded-full text-white text-[14px] font-medium transition-opacity duration-300 pointer-events-none"
        style={{
          bottom: '6rem',
          backgroundColor: '#1C1917',
          border: '1px solid rgba(255,255,255,0.15)',
          opacity: showToast ? 1 : 0,
        }}
      >
        <span className="material-symbols-outlined text-[18px]" style={{ color: '#4caf50' }}>
          check_circle
        </span>
        Tilfojet til kurv
      </div>
    </div>
  )
}
