import { useStore } from '../store'

interface CartDrawerProps {
  open: boolean
  onClose: () => void
  onCheckout: () => void
}

export default function CartDrawer({ open, onClose, onCheckout }: CartDrawerProps) {
  const { cart, addToCart, removeFromCart, cartTotal } = useStore()

  const total = cartTotal()

  // addToCart increments by 1 if item exists, or inserts as-is if new.
  // So to increase: call addToCart which bumps qty by 1.
  function handleIncrease(itemId: string) {
    const item = cart.find(i => i.id === itemId)
    if (!item) return
    addToCart({ ...item })
  }

  // To decrease: remove the row entirely, then re-insert with qty-1.
  // Because after removeFromCart the id no longer exists, addToCart will
  // insert the new item as-is (preserving the qty value in the payload).
  function handleDecrease(itemId: string) {
    const item = cart.find(i => i.id === itemId)
    if (!item) return
    removeFromCart(itemId)
    if (item.qty > 1) {
      addToCart({ ...item, qty: item.qty - 1 })
    }
  }

  return (
    <>
      {/* Overlay */}
      {open && (
        <div
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      {/* Drawer */}
      <div
        className="fixed bottom-0 left-0 right-0 max-w-md mx-auto z-50 rounded-t-[28px] pb-safe"
        style={{
          backgroundColor: '#FFFFFF',
          transform: open ? 'translateY(0)' : 'translateY(100%)',
          transition: 'transform 300ms ease',
        }}
        role="dialog"
        aria-modal="true"
        aria-label="Din kurv"
      >
        {/* Handle bar */}
        <div
          className="w-10 h-1 rounded-full mx-auto mt-3 mb-4"
          style={{ backgroundColor: 'rgba(0,0,0,0.12)' }}
        />

        {/* Title */}
        <h2
          className="px-5 mb-2"
          style={{ fontFamily: 'Montserrat, sans-serif', fontSize: '22px', fontWeight: 600, color: '#1C1917' }}
        >
          Din kurv
        </h2>

        {/* Cart items */}
        <div className="overflow-y-auto max-h-64 hide-scrollbar">
          {cart.length === 0 ? (
            <p className="text-center py-10 text-body-md" style={{ color: '#78716C' }}>
              Din kurv er tom
            </p>
          ) : (
            cart.map(item => (
              <div
                key={item.id}
                className="flex items-center justify-between px-5 py-3"
                style={{ borderBottom: '1px solid rgba(0,0,0,0.06)' }}
              >
                {/* Left: name + customizations */}
                <div className="flex-1 min-w-0 mr-3">
                  <p className="text-body-md font-medium truncate" style={{ color: '#1C1917' }}>{item.name}</p>
                  {item.customizations && (
                    <p className="text-[12px] truncate mt-0.5" style={{ color: '#78716C' }}>
                      {item.customizations}
                    </p>
                  )}
                </div>

                {/* Middle: qty controls */}
                <div className="flex items-center gap-2 mr-3">
                  <button
                    onClick={() => handleDecrease(item.id)}
                    className="w-7 h-7 rounded-full flex items-center justify-center active:scale-90 transition-transform"
                    style={{ border: '1px solid rgba(0,0,0,0.15)' }}
                    aria-label={`Fjern en ${item.name}`}
                  >
                    <span className="material-symbols-outlined" style={{ fontSize: '16px', color: '#78716C' }}>
                      remove
                    </span>
                  </button>
                  <span className="text-body-md font-semibold w-4 text-center" style={{ color: '#1C1917' }}>
                    {item.qty}
                  </span>
                  <button
                    onClick={() => handleIncrease(item.id)}
                    className="w-7 h-7 rounded-full flex items-center justify-center active:scale-90 transition-transform"
                    style={{ border: '1px solid rgba(0,0,0,0.15)' }}
                    aria-label={`Tilføj en ${item.name}`}
                  >
                    <span className="material-symbols-outlined" style={{ fontSize: '16px', color: '#78716C' }}>
                      add
                    </span>
                  </button>
                </div>

                {/* Right: price */}
                <p className="text-body-md font-semibold whitespace-nowrap" style={{ color: '#F4A261' }}>
                  {item.price * item.qty},-
                </p>
              </div>
            ))
          )}
        </div>

        {/* Total row */}
        <div className="px-5 py-4 flex justify-between items-center">
          <span style={{ fontFamily: 'Montserrat, sans-serif', fontSize: '18px', fontWeight: 600, color: '#1C1917' }}>
            I alt
          </span>
          <span
            style={{ fontFamily: 'Montserrat, sans-serif', fontSize: '22px', fontWeight: 700, color: '#F4A261' }}
          >
            {total},-
          </span>
        </div>

        {/* Checkout button */}
        <div className="mx-5 mb-4">
          <button
            onClick={onCheckout}
            disabled={cart.length === 0}
            className="w-full btn-red rounded-full py-4 font-headline text-headline-sm disabled:opacity-40 disabled:cursor-not-allowed transition-opacity"
          >
            Ga til betaling
          </button>
        </div>
      </div>
    </>
  )
}
