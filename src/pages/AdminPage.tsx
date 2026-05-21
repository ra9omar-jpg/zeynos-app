import { useState } from 'react'
import TopBar from '../components/TopBar'
import { useStore } from '../store'

interface Order {
  id: string
  customer: string
  items: string
  total: number
  time: string
  status: 'pending' | 'accepted' | 'rejected'
}

const MOCK_ORDERS: Order[] = [
  { id: 'A001', customer: 'Rani K.', items: 'Shawarma Menu x1', total: 119, time: '14:23', status: 'pending' },
  { id: 'A002', customer: 'Mads L.', items: 'Durum Kebab x2, Vand', total: 155, time: '14:18', status: 'pending' },
  { id: 'A003', customer: 'Sofia M.', items: 'Kylling Pita x1', total: 62, time: '14:10', status: 'accepted' },
]

export default function AdminPage() {
  const { setPage } = useStore()
  const [orders, setOrders] = useState<Order[]>(MOCK_ORDERS)

  function updateStatus(id: string, status: 'accepted' | 'rejected') {
    setOrders(prev => prev.map(o => o.id === id ? { ...o, status } : o))
  }

  const pending = orders.filter(o => o.status === 'pending')
  const accepted = orders.filter(o => o.status === 'accepted')

  return (
    <div style={{ backgroundColor: '#F5F1EE', minHeight: '100dvh', paddingBottom: 40, fontFamily: 'Poppins, sans-serif' }}>
      <TopBar showBack onBack={() => setPage('home')} title="Admin" />

      <div style={{ padding: '20px 20px 0' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 24 }}>
          {[
            { label: 'Afventer', value: pending.length },
            { label: 'Accepteret', value: accepted.length },
          ].map(stat => (
            <div key={stat.label} style={{
              backgroundColor: '#FFFFFF',
              border: '1px solid #E5DDD9',
              borderRadius: 16,
              padding: '16px 18px',
              boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
            }}>
              <div style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700, fontSize: 28, color: '#D32F2F' }}>{stat.value}</div>
              <div style={{ fontFamily: 'Poppins, sans-serif', fontSize: 13, color: '#6B5E58', marginTop: 4 }}>{stat.label}</div>
            </div>
          ))}
        </div>

        <div style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700, fontSize: 18, color: '#1A1A1A', marginBottom: 12 }}>
          Indgående ordrer
        </div>

        {orders.map(order => (
          <div key={order.id} style={{
            backgroundColor: '#FFFFFF',
            border: '1px solid #E5DDD9',
            borderRadius: 18,
            padding: '16px 18px',
            marginBottom: 12,
            boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 }}>
              <div>
                <div style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700, fontSize: 16, color: '#1A1A1A' }}>{order.customer}</div>
                <div style={{ fontFamily: 'Poppins, sans-serif', fontSize: 13, color: '#6B5E58', marginTop: 2 }}>{order.items}</div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700, fontSize: 15, color: '#D32F2F' }}>{order.total} DKK</div>
                <div style={{ fontFamily: 'Poppins, sans-serif', fontSize: 11, color: '#B8A9A4', marginTop: 2 }}>{order.time}</div>
              </div>
            </div>

            {order.status === 'pending' && (
              <div style={{ display: 'flex', gap: 10, marginTop: 12 }}>
                <button
                  onClick={() => updateStatus(order.id, 'accepted')}
                  style={{
                    flex: 1,
                    padding: '12px',
                    backgroundColor: '#2E7D32',
                    color: '#fff',
                    border: 'none',
                    borderRadius: 9999,
                    fontFamily: 'Poppins, sans-serif',
                    fontWeight: 700,
                    fontSize: 14,
                    cursor: 'pointer',
                  }}
                >
                  Accepter
                </button>
                <button
                  onClick={() => updateStatus(order.id, 'rejected')}
                  style={{
                    flex: 1,
                    padding: '12px',
                    backgroundColor: 'transparent',
                    color: '#D32F2F',
                    border: '1px solid #D32F2F',
                    borderRadius: 9999,
                    fontFamily: 'Poppins, sans-serif',
                    fontWeight: 600,
                    fontSize: 14,
                    cursor: 'pointer',
                  }}
                >
                  Afvis
                </button>
              </div>
            )}

            {order.status === 'pending' && (
              <div style={{
                marginTop: 10,
                padding: '6px 14px',
                backgroundColor: '#FFF3CD',
                borderRadius: 9999,
                display: 'inline-block',
                fontFamily: 'Poppins, sans-serif',
                fontSize: 11,
                color: '#856404',
                fontWeight: 600,
              }}>
                Afventer
              </div>
            )}

            {order.status === 'accepted' && (
              <div style={{
                marginTop: 10,
                padding: '6px 14px',
                backgroundColor: '#D4EDDA',
                borderRadius: 9999,
                display: 'inline-block',
                fontFamily: 'Poppins, sans-serif',
                fontSize: 11,
                color: '#155724',
                fontWeight: 600,
              }}>
                Accepteret
              </div>
            )}

            {order.status === 'rejected' && (
              <div style={{
                marginTop: 10,
                padding: '6px 14px',
                backgroundColor: '#F8D7DA',
                borderRadius: 9999,
                display: 'inline-block',
                fontFamily: 'Poppins, sans-serif',
                fontSize: 11,
                color: '#721C24',
                fontWeight: 600,
              }}>
                Afvist
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
