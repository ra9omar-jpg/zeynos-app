import { useStore } from '../store'
import type { Page } from '../types'

interface Tab {
  page: Page
  label: string
  icon: string
}

const TABS: Tab[] = [
  { page: 'home',    label: 'Hjem',   icon: 'home' },
  { page: 'order',   label: 'Bestil', icon: 'restaurant_menu' },
  { page: 'rewards', label: 'Bonus',  icon: 'card_giftcard' },
  { page: 'game',    label: 'Spil',   icon: 'sports_esports' },
  { page: 'profile', label: 'Profil', icon: 'person' },
]

export default function BottomNav() {
  const { page, setPage, cartCount } = useStore()
  const count = cartCount()

  return (
    <nav className="fixed bottom-0 left-0 right-0 max-w-md mx-auto z-50">
      <div
        className="rounded-t-2xl flex justify-around items-center px-2 py-2 pb-safe"
        style={{ background: 'rgba(255,255,255,0.92)', backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(20px)', borderTop: '1px solid rgba(0,0,0,0.08)' }}
      >
        {TABS.map((tab) => {
          const active = page === tab.page
          return (
            <button
              key={tab.page}
              onClick={() => setPage(tab.page)}
              className="flex flex-col items-center gap-1 py-1 px-3 rounded-xl transition-all active:scale-90 relative"
              style={{ transform: active ? 'scale(1.08)' : 'scale(1)' }}
              aria-label={tab.label}
              aria-current={active ? 'page' : undefined}
            >
              <span
                className={`material-symbols-outlined text-2xl transition-all ${active ? 'material-fill' : ''}`}
                style={{ color: active ? '#E63946' : '#9C8A88' }}
              >
                {tab.icon}
              </span>
              <span
                className="font-label text-[11px] font-semibold tracking-wide transition-colors"
                style={{ color: active ? '#E63946' : '#9C8A88' }}
              >
                {tab.label}
              </span>

              {tab.page === 'order' && count > 0 && (
                <span className="absolute top-0 right-2 min-w-[16px] h-4 bg-brand-red rounded-full flex items-center justify-center px-1">
                  <span className="text-[10px] font-bold text-white leading-none">
                    {count > 99 ? '99+' : count}
                  </span>
                </span>
              )}
            </button>
          )
        })}
      </div>
    </nav>
  )
}
