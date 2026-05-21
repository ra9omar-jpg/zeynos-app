import { useState } from 'react'
import TopBar from '../components/TopBar'
import { useStore } from '../store'

export default function CheckoutPage() {
  const [instructions, setInstructions] = useState('')
  const { cart, removeFromCart, clearCart, addToCart, cartTotal, setPage, addStamp } = useStore()

  function handleQtyDown(id: string, qty: number) {
    if (qty <= 1) {
      removeFromCart(id)
    } else {
      const item = cart.find(i => i.id === id)
      if (item) {
        removeFromCart(id)
        addToCart({ ...item, qty: qty - 1 })
      }
    }
  }

  function handleQtyUp(id: string) {
    const item = cart.find(i => i.id === id)
    if (item) addToCart({ ...item, qty: 1 })
  }

  function handlePay() {
    addStamp()
    clearCart()
    setPage('orderstatus')
  }

  const subtotal = cartTotal()
  const delivery = 29
  const total = subtotal + delivery

  if (cart.length === 0) {
    return (
      <div style={{ backgroundColor: '#FFFFFF', minHeight: '100dvh', display: 'flex', flexDirection: 'column', fontFamily: 'Poppins, sans-serif' }}>
        <TopBar title="Din kurv" showBack onBack={() => setPage('order')} />
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 16, padding: '0 20px' }}>
          <div style={{ fontSize: 18, color: '#6B5E58', textAlign: 'center' }}>Din kurv er tom</div>
          <button
            onClick={() => setPage('order')}
            style={{
              backgroundColor: '#D32F2F',
              color: '#fff',
              border: 'none',
              borderRadius: 9999,
              padding: '14px 32px',
              fontFamily: 'Poppins, sans-serif',
              fontWeight: 700,
              fontSize: 15,
              cursor: 'pointer',
              marginTop: 8,
            }}
          >
            Se menu
          </button>
        </div>
      </div>
    )
  }

  return (
    <div style={{ backgroundColor: '#FFFFFF', minHeight: '100dvh', paddingBottom: 100, fontFamily: 'Poppins, sans-serif' }}>
      <TopBar title="Din kurv" showBack onBack={() => setPage('order')} />

      <div style={{ padding: '16px 20px 0' }}>

        {/* Page header */}
        <div style={{ fontWeight: 700, fontSize: 22, color: '#1A1A1A', marginBottom: 16 }}>
          Din kurv
        </div>

        {/* Cart items */}
        {cart.map(item => (
          <div key={item.id} style={{
            backgroundColor: '#FFFFFF',
            border: '1px solid #E5DDD9',
            borderRadius: 16,
            padding: '14px 16px',
            marginBottom: 12,
            display: 'flex',
            gap: 14,
            alignItems: 'flex-start',
            boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
          }}>
            <div style={{
              width: 60,
              height: 60,
              borderRadius: 12,
              backgroundColor: '#F5F1EE',
              flexShrink: 0,
              overflow: 'hidden',
            }}>
              {item.image && <img src={item.image} alt={item.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />}
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div style={{ fontWeight: 700, fontSize: 15, color: '#1A1A1A' }}>{item.name}</div>
                <div style={{ fontWeight: 700, fontSize: 13, color: '#1A1A1A', whiteSpace: 'nowrap' }}>
                  {item.price * item.qty} DKK
                </div>
              </div>
              {item.customizations && (
                <div style={{ fontSize: 12, color: '#6B5E58', marginTop: 3 }}>{item.customizations}</div>
              )}
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 10 }}>
                <button
                  onClick={() => handleQtyDown(item.id, item.qty)}
                  style={{
                    width: 28, height: 28, borderRadius: '50%',
                    backgroundColor: '#FFFFFF', border: '1px solid #E5DDD9',
                    color: '#D32F2F', cursor: 'pointer', fontSize: 18, lineHeight: '1',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontFamily: 'Poppins, sans-serif',
                  }}
                >
                  -
                </button>
                <span style={{ fontSize: 14, color: '#1A1A1A', minWidth: 16, textAlign: 'center', fontWeight: 600 }}>{item.qty}</span>
                <button
                  onClick={() => handleQtyUp(item.id)}
                  style={{
                    width: 28, height: 28, borderRadius: '50%',
                    backgroundColor: '#D32F2F', border: 'none',
                    color: '#fff', cursor: 'pointer', fontSize: 18, lineHeight: '1',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontFamily: 'Poppins, sans-serif',
                  }}
                >
                  +
                </button>
              </div>
            </div>
          </div>
        ))}

        {/* Special instrukser */}
        <div style={{
          backgroundColor: '#FFFFFF',
          border: '1px solid #E5DDD9',
          borderRadius: 16,
          padding: '16px 18px',
          marginBottom: 16,
          boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
        }}>
          <label style={{
            display: 'block',
            fontFamily: 'Poppins, sans-serif',
            fontSize: 13,
            fontWeight: 600,
            color: '#1A1A1A',
            marginBottom: 10,
          }}>
            Special instrukser
          </label>
          <textarea
            value={instructions}
            onChange={e => setInstructions(e.target.value)}
            placeholder="Ingen løg, ekstra sauce, allergi..."
            rows={3}
            style={{
              width: '100%',
              border: '1.5px solid #E5DDD9',
              borderRadius: 10,
              padding: '10px 12px',
              fontFamily: 'Poppins, sans-serif',
              fontSize: 13,
              color: '#1A1A1A',
              backgroundColor: '#FAFAF9',
              resize: 'none',
              outline: 'none',
              boxSizing: 'border-box',
            }}
            onFocus={e => { e.target.style.borderColor = '#D32F2F' }}
            onBlur={e => { e.target.style.borderColor = '#E5DDD9' }}
          />
        </div>

        {/* Order summary */}
        <div style={{
          backgroundColor: '#F5F1EE',
          borderRadius: 16,
          padding: '16px 18px',
          marginBottom: 20,
        }}>
          {[
            { label: 'Subtotal', value: `${subtotal} DKK` },
            { label: 'Levering', value: `${delivery} DKK` },
          ].map(row => (
            <div key={row.label} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10 }}>
              <span style={{ fontSize: 14, color: '#6B5E58' }}>{row.label}</span>
              <span style={{ fontSize: 13, color: '#1A1A1A' }}>{row.value}</span>
            </div>
          ))}
          <div style={{ borderTop: '1px solid #E5DDD9', paddingTop: 12, display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
            <span style={{ fontWeight: 700, fontSize: 18, color: '#1A1A1A' }}>Samlet pris</span>
            <span style={{ fontWeight: 700, fontSize: 20, color: '#1A1A1A' }}>{total} DKK</span>
          </div>
        </div>

        {/* Payment buttons */}
        <div style={{ marginBottom: 10 }}>
          <div style={{ fontSize: 11, color: '#B8A9A4', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 10, fontFamily: 'Poppins, sans-serif' }}>
            Hurtig betaling
          </div>
          <div style={{ display: 'flex', gap: 10 }}>
            <button
              onClick={handlePay}
              style={{
                flex: 1,
                padding: '14px',
                backgroundColor: '#000000',
                border: 'none',
                borderRadius: 9999,
                fontFamily: 'Poppins, sans-serif',
                fontWeight: 700,
                fontSize: 14,
                color: '#FFFFFF',
                cursor: 'pointer',
              }}
            >
              Apple Pay
            </button>
            <button
              onClick={handlePay}
              style={{
                flex: 1,
                padding: '14px',
                backgroundColor: '#FFFFFF',
                border: '1px solid #E5DDD9',
                borderRadius: 9999,
                fontFamily: 'Poppins, sans-serif',
                fontWeight: 700,
                fontSize: 14,
                color: '#1A1A1A',
                cursor: 'pointer',
              }}
            >
              Google Pay
            </button>
          </div>
        </div>
      </div>

      {/* Fixed bottom Betal nu button */}
      <div style={{
        position: 'fixed',
        bottom: 0,
        left: '50%',
        transform: 'translateX(-50%)',
        width: '100%',
        maxWidth: 448,
        padding: '12px 20px 24px',
        backgroundColor: '#FFFFFF',
        borderTop: '1px solid #E5DDD9',
      }}>
        <button
          onClick={handlePay}
          style={{
            width: '100%',
            padding: '18px',
            backgroundColor: '#D32F2F',
            color: '#fff',
            border: 'none',
            borderRadius: 9999,
            fontFamily: 'Poppins, sans-serif',
            fontWeight: 700,
            fontSize: 16,
            cursor: 'pointer',
          }}
        >
          Betal nu  {total} DKK
        </button>
      </div>
    </div>
  )
}
