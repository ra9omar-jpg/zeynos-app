import { useState } from 'react'
import TopBar from '../components/TopBar'
import { useStore } from '../store'

export default function CheckoutPage() {
  const { cart, cartTotal, clearCart, addStamp, setPage } = useStore()
  const [orderPlaced, setOrderPlaced] = useState(false)
  const [paymentMethod, setPaymentMethod] = useState<'apple' | 'card'>('apple')
  const [orderNumber] = useState(() => Math.floor(Math.random() * 900 + 100))

  const total = cartTotal()

  function handlePay() {
    addStamp()
    clearCart()
    setOrderPlaced(true)
  }

  // Success screen
  if (orderPlaced) {
    return (
      <div
        className="flex flex-col justify-center items-center min-h-dvh px-5 text-center"
        style={{ backgroundColor: '#FAF8F5' }}
      >
        <span
          className="material-symbols-outlined material-fill"
          style={{ fontSize: '96px', color: '#e7c268' }}
        >
          check_circle
        </span>
        <h2
          className="mt-4"
          style={{ fontFamily: 'Montserrat, sans-serif', fontSize: '28px', fontWeight: 700, color: '#1C1917' }}
        >
          Ordre bekræftet!
        </h2>
        <p className="text-body-md mt-2" style={{ color: '#78716C' }}>Klar om 15-20 min</p>
        <p className="text-body-md font-semibold mt-1" style={{ color: '#44403C' }}>
          Ordre #ZK{orderNumber}
        </p>
        <button
          onClick={() => setPage('home')}
          className="btn-red rounded-full px-10 py-4 font-headline text-headline-sm mt-8 active:scale-95 transition-transform"
        >
          Ga hjem
        </button>
        <p className="font-label text-sm mt-3" style={{ color: '#C0920A' }}>+1 stempel tilføjet til dit kort</p>
      </div>
    )
  }

  // Checkout screen
  return (
    <div className="flex flex-col min-h-dvh" style={{ backgroundColor: '#FAF8F5' }}>
      <TopBar title="Betaling" onBack={() => setPage('order')} />

      <div className="flex-1 overflow-y-auto hide-scrollbar px-5 pb-32">
        {/* Header */}
        <h1
          className="mt-6"
          style={{ fontFamily: 'Montserrat, sans-serif', fontSize: '28px', fontWeight: 700, color: '#1C1917' }}
        >
          Din ordre
        </h1>
        <p className="text-body-md mt-1" style={{ color: '#78716C' }}>
          Gennemse din ordre for betaling
        </p>

        {/* Order summary card */}
        <div
          className="rounded-[20px] p-4 mt-4"
          style={{
            backgroundColor: '#FFFFFF',
            border: '1px solid rgba(0,0,0,0.08)',
            boxShadow: '0 1px 6px rgba(0,0,0,0.05)',
          }}
        >
          {cart.map((item, idx) => (
            <div
              key={item.id}
              className={`flex items-center gap-3 py-3 ${idx < cart.length - 1 ? 'border-b' : ''}`}
              style={idx < cart.length - 1 ? { borderBottomColor: 'rgba(0,0,0,0.06)' } : undefined}
            >
              {/* Thumbnail placeholder */}
              <div
                className="w-12 h-12 rounded-lg flex-shrink-0"
                style={{ backgroundColor: '#F0EDE9' }}
              />

              {/* Name + customizations */}
              <div className="flex-1 min-w-0">
                <p className="text-body-md font-medium truncate" style={{ color: '#1C1917' }}>{item.name}</p>
                {item.customizations && (
                  <p className="text-[12px] mt-0.5 truncate" style={{ color: '#78716C' }}>
                    {item.customizations}
                  </p>
                )}
              </div>

              {/* Price */}
              <p className="text-body-md font-semibold whitespace-nowrap" style={{ color: '#F4A261' }}>
                {item.price * item.qty},-
              </p>
            </div>
          ))}

          {/* Total row */}
          <div
            className="flex justify-between items-center pt-3 mt-1 border-t"
            style={{ borderTopColor: 'rgba(0,0,0,0.08)' }}
          >
            <span className="text-body-md font-semibold" style={{ color: '#1C1917' }}>I alt</span>
            <span
              style={{ fontFamily: 'Montserrat, sans-serif', fontSize: '20px', fontWeight: 700, color: '#F4A261' }}
            >
              {total},-
            </span>
          </div>
        </div>

        {/* Pickup details card */}
        <div
          className="rounded-[20px] p-4 mt-3 flex items-center justify-between"
          style={{
            backgroundColor: '#FFFFFF',
            border: '1px solid rgba(0,0,0,0.08)',
            boxShadow: '0 1px 6px rgba(0,0,0,0.05)',
          }}
        >
          <div className="flex items-center gap-3">
            <div
              className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
              style={{ backgroundColor: 'rgba(230,57,70,0.1)' }}
            >
              <span className="material-symbols-outlined" style={{ fontSize: '20px', color: '#E63946' }}>
                schedule
              </span>
            </div>
            <div>
              <p className="text-body-md font-medium" style={{ color: '#1C1917' }}>Afhentning om 15-20 min</p>
              <p className="text-[12px] mt-0.5" style={{ color: '#78716C' }}>
                Zeynos Kebab, Frederikssundsvej
              </p>
            </div>
          </div>
          <button className="text-body-md font-medium ml-3 flex-shrink-0" style={{ color: '#E63946' }}>
            Ret
          </button>
        </div>

        {/* Loyalty bonus */}
        <div
          className="rounded-[20px] p-4 mt-3 flex items-center justify-between"
          style={{
            background: 'linear-gradient(to right, rgba(230,57,70,0.12), rgba(244,162,97,0.12))',
            border: '1px solid rgba(244,162,97,0.3)',
          }}
        >
          <div className="flex items-center gap-3">
            <span
              className="material-symbols-outlined material-fill"
              style={{ fontSize: '30px', color: '#C4520A' }}
            >
              star
            </span>
            <div>
              <p className="font-semibold text-body-md" style={{ color: '#C4520A' }}>Loyalitetsbonus</p>
              <p className="text-[12px] mt-0.5" style={{ color: '#78716C' }}>Du optjener</p>
            </div>
          </div>
          <span
            style={{ fontFamily: 'Montserrat, sans-serif', fontSize: '22px', fontWeight: 700, color: '#C4520A' }}
          >
            +1 stempel
          </span>
        </div>

        {/* Payment methods */}
        <h3
          className="mt-5 mb-3"
          style={{ fontFamily: 'Montserrat, sans-serif', fontSize: '18px', fontWeight: 600, color: '#1C1917' }}
        >
          Betalingsmetode
        </h3>
        <div className="grid grid-cols-2 gap-3">
          {/* Apple Pay */}
          <button
            onClick={() => setPaymentMethod('apple')}
            className="rounded-[20px] p-4 flex flex-col items-center gap-2 transition-colors"
            style={{
              backgroundColor: '#FFFFFF',
              border: paymentMethod === 'apple' ? '2px solid #E63946' : '1px solid rgba(0,0,0,0.1)',
              boxShadow: '0 1px 6px rgba(0,0,0,0.05)',
            }}
          >
            <span className="material-symbols-outlined" style={{ fontSize: '28px', color: '#1C1917' }}>
              payments
            </span>
            <span className="text-body-md font-medium" style={{ color: '#1C1917' }}>Apple Pay</span>
          </button>

          {/* Card */}
          <button
            onClick={() => setPaymentMethod('card')}
            className="rounded-[20px] p-4 flex flex-col items-center gap-2 transition-colors"
            style={{
              backgroundColor: '#FFFFFF',
              border: paymentMethod === 'card' ? '2px solid #E63946' : '1px solid rgba(0,0,0,0.1)',
              boxShadow: '0 1px 6px rgba(0,0,0,0.05)',
            }}
          >
            <span className="material-symbols-outlined" style={{ fontSize: '28px', color: '#1C1917' }}>
              credit_card
            </span>
            <span className="text-body-md font-medium" style={{ color: '#1C1917' }}>Kort</span>
          </button>
        </div>

        {/* Pay button */}
        <button
          onClick={handlePay}
          className="btn-red w-full rounded-full py-4 font-headline text-headline-sm mt-5 shadow-fab active:scale-95 transition-transform"
        >
          Betal {total},-
        </button>
      </div>
    </div>
  )
}
