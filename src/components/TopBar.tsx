import { useStore } from '../store'
import ZeynosLogo from './ZeynosLogo'

interface TopBarProps {
  title?: string
  showCart?: boolean
  showBack?: boolean
  onBack?: () => void
}

export default function TopBar({ title, showCart, showBack, onBack }: TopBarProps) {
  const { setPage, cartCount } = useStore()
  const count = cartCount()

  return (
    <div style={{
      position: 'sticky',
      top: 0,
      zIndex: 50,
      backgroundColor: '#FFFFFF',
      borderBottom: '1px solid #E5DDD9',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 20px',
      height: 56,
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        {showBack && (
          <button
            onClick={onBack}
            style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#1A1A1A', display: 'flex', alignItems: 'center', padding: 4 }}
          >
            <span className="material-symbols-rounded" style={{ fontSize: 24 }}>arrow_back</span>
          </button>
        )}
        {title ? (
          <span style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700, fontSize: 18, color: '#1A1A1A' }}>
            {title}
          </span>
        ) : (
          <ZeynosLogo height={40} />
        )}
      </div>

      {showCart && (
        <button
          onClick={() => setPage('checkout')}
          style={{
            position: 'relative',
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            padding: 8,
            display: 'flex',
            alignItems: 'center',
            color: '#1A1A1A',
          }}
        >
          <span className="material-symbols-rounded" style={{ fontSize: 26 }}>shopping_bag</span>
          {count > 0 && (
            <span style={{
              position: 'absolute',
              top: 4,
              right: 4,
              backgroundColor: '#D32F2F',
              color: '#fff',
              fontFamily: 'Poppins, sans-serif',
              fontWeight: 700,
              fontSize: 9,
              width: 16,
              height: 16,
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}>
              {count}
            </span>
          )}
        </button>
      )}
    </div>
  )
}
