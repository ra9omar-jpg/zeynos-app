import { useStore } from '../store'

interface TopBarProps {
  title?: string
  showCart?: boolean
  onBack?: () => void
  onCartClick?: () => void
}

export default function TopBar({ title, showCart = false, onBack, onCartClick }: TopBarProps) {
  const { cartCount, setPage } = useStore()
  const count = cartCount()

  return (
    <header
      className="sticky top-0 z-50 h-16 flex items-center px-4 max-w-md mx-auto w-full"
      style={{ background: 'rgba(255,255,255,0.92)', backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(20px)', borderBottom: '1px solid rgba(0,0,0,0.08)' }}
    >
      {/* Left */}
      <div className="w-10 flex items-center">
        {onBack ? (
          <button
            onClick={onBack}
            className="flex items-center justify-center w-9 h-9 rounded-full active:scale-90 transition-transform"
            aria-label="Tilbage"
          >
            <span className="material-symbols-outlined" style={{ color: '#78716C' }}>arrow_back</span>
          </button>
        ) : (
          <button
            className="flex items-center justify-center w-9 h-9 rounded-full active:scale-90 transition-transform"
            aria-label="Menu"
          >
            <span className="material-symbols-outlined" style={{ color: '#78716C' }}>menu</span>
          </button>
        )}
      </div>

      {/* Center */}
      <div className="flex-1 flex justify-center">
        <h1
          className="font-display font-bold tracking-widest uppercase text-sm"
          style={{ letterSpacing: '0.18em', color: '#E63946' }}
        >
          {title ?? 'ZEYNOS KEBAB'}
        </h1>
      </div>

      {/* Right */}
      <div className="w-10 flex items-center justify-end">
        {showCart ? (
          <button
            onClick={() => onCartClick ? onCartClick() : setPage('checkout')}
            className="relative flex items-center justify-center w-9 h-9 rounded-full active:scale-90 transition-transform"
            aria-label={`Kurv${count > 0 ? `, ${count} varer` : ''}`}
          >
            <span className="material-symbols-outlined" style={{ color: '#78716C' }}>shopping_basket</span>
            {count > 0 && (
              <span className="absolute top-0 right-0 min-w-[16px] h-4 bg-brand-red rounded-full flex items-center justify-center px-1">
                <span className="text-[10px] font-bold text-white leading-none">
                  {count > 99 ? '99+' : count}
                </span>
              </span>
            )}
          </button>
        ) : (
          <div className="w-9" />
        )}
      </div>
    </header>
  )
}
