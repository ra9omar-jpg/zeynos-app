import TopBar from '../components/TopBar'
import { useStore } from '../store'

const MOCK_ORDERS = [
  { id: 'ord-1', item: 'Shawarma Menu', date: '18. maj', price: 119, status: 'Afhentet' },
  { id: 'ord-2', item: 'Durum Kebab x2', date: '15. maj', price: 138, status: 'Afhentet' },
  { id: 'ord-3', item: 'Kylling Pita', date: '10. maj', price: 62, status: 'Afhentet' },
]

function getInitials(name: string): string {
  return name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2)
}

export default function ProfilePage() {
  const { user, setUser, setPage, addToCart } = useStore()

  function handleLogout() {
    setUser(null)
    setPage('welcome')
  }

  return (
    <div style={{ backgroundColor: '#FFFFFF', minHeight: '100dvh', paddingBottom: 88, fontFamily: 'Poppins, sans-serif' }}>
      <TopBar title="Profil" />

      <div style={{ padding: '24px 20px 0' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 28 }}>
          <div style={{
            width: 64,
            height: 64,
            borderRadius: '50%',
            backgroundColor: '#D32F2F',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: 'Poppins, sans-serif',
            fontWeight: 800,
            fontSize: 24,
            color: '#fff',
            flexShrink: 0,
          }}>
            {getInitials(user?.name ?? 'G')}
          </div>
          <div>
            <div style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 800, fontSize: 22, color: '#1A1A1A' }}>{user?.name ?? 'Gest'}</div>
            {user?.phone && (
              <div style={{ fontFamily: 'Poppins, sans-serif', fontSize: 12, color: '#6B5E58', marginTop: 2 }}>+45 {user.phone}</div>
            )}
          </div>
        </div>

        <div style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700, fontSize: 18, color: '#1A1A1A', marginBottom: 12 }}>
          Mine ordrer
        </div>
        {MOCK_ORDERS.map(order => (
          <div key={order.id} style={{
            backgroundColor: '#FFFFFF',
            border: '1px solid #E5DDD9',
            borderRadius: 16,
            padding: '14px 16px',
            marginBottom: 10,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
          }}>
            <div>
              <div style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 600, fontSize: 15, color: '#1A1A1A' }}>{order.item}</div>
              <div style={{ fontFamily: 'Poppins, sans-serif', fontSize: 11, color: '#6B5E58', marginTop: 2 }}>{order.date}</div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700, fontSize: 14, color: '#D32F2F' }}>{order.price} DKK</div>
                <div style={{ fontFamily: 'Poppins, sans-serif', fontSize: 11, color: '#B8A9A4', marginTop: 2 }}>{order.status}</div>
              </div>
              <button
                onClick={() => {
                  addToCart({ id: order.id, name: order.item, price: order.price, qty: 1 })
                  setPage('checkout')
                }}
                style={{
                  backgroundColor: 'transparent',
                  border: '1px solid #D32F2F',
                  borderRadius: 9999,
                  padding: '6px 14px',
                  fontFamily: 'Poppins, sans-serif',
                  fontWeight: 600,
                  fontSize: 12,
                  color: '#D32F2F',
                  cursor: 'pointer',
                  whiteSpace: 'nowrap',
                  flexShrink: 0,
                }}
              >
                Genbestil
              </button>
            </div>
          </div>
        ))}

        <div style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700, fontSize: 18, color: '#1A1A1A', margin: '24px 0 12px' }}>
          Indstillinger
        </div>

        {[
          { icon: 'notifications', label: 'Notifikationer', action: undefined },
          { icon: 'credit_card', label: 'Betaling', action: undefined },
          { icon: 'privacy_tip', label: 'Privatlivspolitik', action: () => setPage('privacy') },
        ].map(item => (
          <div
            key={item.label}
            onClick={item.action}
            style={{
              backgroundColor: '#FFFFFF',
              borderBottom: '1px solid #E5DDD9',
              padding: '16px 4px',
              display: 'flex',
              alignItems: 'center',
              gap: 14,
              cursor: 'pointer',
            }}
          >
            <span className="material-symbols-rounded" style={{ fontSize: 22, color: '#D32F2F' }}>{item.icon}</span>
            <span style={{ flex: 1, fontFamily: 'Poppins, sans-serif', fontSize: 15, color: '#1A1A1A' }}>{item.label}</span>
            <span className="material-symbols-rounded" style={{ fontSize: 18, color: '#B8A9A4' }}>chevron_right</span>
          </div>
        ))}

        <button
          onClick={handleLogout}
          style={{
            width: '100%',
            marginTop: 24,
            padding: '16px',
            backgroundColor: 'transparent',
            border: '1px solid #D32F2F',
            borderRadius: 9999,
            fontFamily: 'Poppins, sans-serif',
            fontWeight: 700,
            fontSize: 15,
            color: '#D32F2F',
            cursor: 'pointer',
          }}
        >
          Log ud
        </button>
      </div>
    </div>
  )
}
