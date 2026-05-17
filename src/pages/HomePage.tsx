import { useStore } from '../store'
import TopBar from '../components/TopBar'
import DealCountdown from '../components/DealCountdown'

const dealEnd = new Date()
dealEnd.setHours(19, 0, 0, 0)

export default function HomePage() {
  const { user, setPage, addToCart } = useStore()

  const stamps = user?.stamps ?? 0
  const stampsNeeded = 9 - stamps

  return (
    <main style={{ minHeight: '100vh', backgroundColor: '#FAF8F5', overflowY: 'auto', paddingBottom: '7rem' }}>
      {/* 1. Top bar */}
      <TopBar showCart title="" />

      {/* 2. Header greeting */}
      <section style={{ padding: '1rem 1.25rem 0', marginBottom: '1.25rem' }}>
        <h2
          style={{
            fontFamily: 'Montserrat, sans-serif',
            fontSize: '24px',
            fontWeight: 700,
            color: '#1C1917',
            margin: 0,
          }}
        >
          Hej {user?.name ?? 'Gæst'}
        </h2>
        <p
          style={{
            fontFamily: 'Inter, sans-serif',
            fontSize: '15px',
            color: '#78716C',
            marginTop: '4px',
            marginBottom: 0,
          }}
        >
          Klar til en premium kebab oplevelse?
        </p>
      </section>

      {/* 3. Today's Deal banner */}
      <div
        style={{
          margin: '0 1.25rem',
          borderRadius: '24px',
          padding: '1.5rem',
          position: 'relative',
          overflow: 'hidden',
          backgroundColor: '#FFFFFF',
          border: '1px solid rgba(0,0,0,0.08)',
          boxShadow: '0 2px 12px rgba(0,0,0,0.06)',
        }}
      >
        {/* Background gradient decoration */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            pointerEvents: 'none',
            background: 'linear-gradient(135deg, rgba(230,57,70,0.12) 0%, rgba(244,162,97,0.18) 100%)',
            borderRadius: '24px',
          }}
        />

        {/* Notification badge */}
        <div style={{ position: 'relative', display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
          <span
            className="material-symbols-rounded"
            style={{ fontSize: '18px', color: '#E63946' }}
          >
            notifications_active
          </span>
          <span
            style={{
              fontSize: '11px',
              fontWeight: 600,
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
              color: '#E63946',
            }}
          >
            Ny deal fra Zeynos
          </span>
        </div>

        {/* Deal title */}
        <h3
          style={{
            position: 'relative',
            fontFamily: 'Montserrat, sans-serif',
            fontSize: '22px',
            fontWeight: 600,
            color: '#1C1917',
            lineHeight: 1.3,
            marginBottom: '16px',
            marginTop: 0,
          }}
        >
          I dag 17–19: Gratis cola til alle app-ordrer
        </h3>

        {/* Countdown */}
        <div style={{ position: 'relative' }}>
          <DealCountdown endsAt={dealEnd} label="Slutter om" />
        </div>
      </div>

      {/* 4. Loyalty Progress card */}
      <div
        style={{
          margin: '1rem 1.25rem 0',
          borderRadius: '24px',
          padding: '1.5rem',
          background: 'linear-gradient(135deg, #E63946 0%, #F4A261 100%)',
        }}
      >
        <h3
          style={{
            fontFamily: 'Montserrat, sans-serif',
            fontSize: '22px',
            fontWeight: 600,
            color: '#ffffff',
            margin: 0,
          }}
        >
          Stempelkort
        </h3>

        <p
          style={{
            fontFamily: 'Inter, sans-serif',
            fontSize: '14px',
            color: 'rgba(255,255,255,0.85)',
            marginTop: '4px',
            marginBottom: 0,
          }}
        >
          {stamps} / 9 stempler — {stampsNeeded > 0 ? `${stampsNeeded} fra gratis shawarma` : 'Gratis shawarma klar!'}
        </p>

        {/* Progress segments */}
        <div style={{ display: 'flex', gap: '6px', marginTop: '16px' }}>
          {Array.from({ length: 9 }).map((_, i) => (
            <div
              key={i}
              style={{
                height: '8px',
                flex: 1,
                borderRadius: '9999px',
                background: i < stamps ? '#ffffff' : 'rgba(255,255,255,0.3)',
              }}
            />
          ))}
        </div>

        {stamps >= 9 && (
          <p
            style={{
              marginTop: '12px',
              textAlign: 'center',
              fontFamily: 'Montserrat, sans-serif',
              fontSize: '13px',
              fontWeight: 600,
              color: '#ffffff',
              letterSpacing: '0.05em',
            }}
          >
            GRATIS SHAWARMA OPTJENT!
          </p>
        )}
      </div>

      {/* 5. Quick Action Bento Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', margin: '1rem 1.25rem 0' }}>
        {/* Bestil nu */}
        <button
          onClick={() => setPage('order')}
          style={{
            backgroundColor: '#FFFFFF',
            border: '1px solid rgba(0,0,0,0.07)',
            boxShadow: '0 1px 4px rgba(0,0,0,0.05)',
            borderRadius: '20px',
            padding: '1rem',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '12px',
            aspectRatio: '1',
            cursor: 'pointer',
          }}
        >
          <div
            style={{
              width: '44px',
              height: '44px',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: 'rgba(230,57,70,0.1)',
            }}
          >
            <span className="material-symbols-rounded" style={{ fontSize: '22px', color: '#E63946' }}>
              restaurant_menu
            </span>
          </div>
          <span
            style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: '11px',
              fontWeight: 600,
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
              textAlign: 'center',
              color: '#1C1917',
            }}
          >
            Bestil nu
          </span>
        </button>

        {/* Gentag ordre */}
        <button
          onClick={() => setPage('order')}
          style={{
            backgroundColor: '#FFFFFF',
            border: '1px solid rgba(0,0,0,0.07)',
            boxShadow: '0 1px 4px rgba(0,0,0,0.05)',
            borderRadius: '20px',
            padding: '1rem',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '12px',
            aspectRatio: '1',
            cursor: 'pointer',
          }}
        >
          <div
            style={{
              width: '44px',
              height: '44px',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: '#F0EDE9',
            }}
          >
            <span className="material-symbols-rounded" style={{ fontSize: '22px', color: '#78716C' }}>
              history
            </span>
          </div>
          <span
            style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: '11px',
              fontWeight: 600,
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
              textAlign: 'center',
              color: '#1C1917',
            }}
          >
            Gentag ordre
          </span>
        </button>

        {/* Scan i butikken */}
        <button
          onClick={() => alert('Vis stempel i kassen')}
          style={{
            backgroundColor: '#FFFFFF',
            border: '1px solid rgba(0,0,0,0.07)',
            boxShadow: '0 1px 4px rgba(0,0,0,0.05)',
            borderRadius: '20px',
            padding: '1rem',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '12px',
            aspectRatio: '1',
            cursor: 'pointer',
          }}
        >
          <div
            style={{
              width: '44px',
              height: '44px',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: '#F0EDE9',
            }}
          >
            <span className="material-symbols-rounded" style={{ fontSize: '22px', color: '#78716C' }}>
              qr_code_scanner
            </span>
          </div>
          <span
            style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: '11px',
              fontWeight: 600,
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
              textAlign: 'center',
              color: '#1C1917',
            }}
          >
            Scan i butikken
          </span>
        </button>

        {/* Spil og vind */}
        <button
          onClick={() => setPage('game')}
          style={{
            backgroundColor: '#FFFFFF',
            border: '1px solid rgba(0,0,0,0.07)',
            boxShadow: '0 1px 4px rgba(0,0,0,0.05)',
            borderRadius: '20px',
            padding: '1rem',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '12px',
            aspectRatio: '1',
            cursor: 'pointer',
          }}
        >
          <div
            style={{
              width: '44px',
              height: '44px',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: 'rgba(231,194,104,0.15)',
            }}
          >
            <span className="material-symbols-rounded" style={{ fontSize: '22px', color: '#e7c268' }}>
              sports_esports
            </span>
          </div>
          <span
            style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: '11px',
              fontWeight: 600,
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
              textAlign: 'center',
              color: '#1C1917',
            }}
          >
            Spil og vind
          </span>
        </button>
      </div>

      {/* 6. Featured Product card */}
      <div
        style={{
          backgroundColor: '#FFFFFF',
          border: '1px solid rgba(0,0,0,0.08)',
          boxShadow: '0 1px 6px rgba(0,0,0,0.05), 0 0 0 1px rgba(0,0,0,0.06)',
          borderRadius: '24px',
          overflow: 'hidden',
          margin: '1rem 1.25rem 0',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        {/* Featured image */}
        <div style={{ height: '176px', overflow: 'hidden' }}>
          <img
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDIgeXAwAtyqDOkGCAC0rbdaQghhO3zmuX5kaIH7kDN8KBxLCweZyAz4VXQO16Q9lqIBm92NfX0EmxckCo3a_PZWLfr1BYnlgonFjCWVcygCPbs1CFoD5rvg74gZU1OM2h9Sp-3qyMO-KTV2Lm6cesoZ-wvkz5ZU9MBnaCmUujGXG-qpCPKtzKR4VWUKULDixR0SDRrdkK2P9iLPRYwUoPiW8bUaqoJsreXLGxkUHXcPU4obgGg0IduDkow00qJMKwx0NCSeT9cw7I"
            alt="Zeynos Shawarma Menu"
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </div>

        {/* Card content */}
        <div style={{ padding: '1rem' }}>
          <h4
            style={{
              fontFamily: 'Montserrat, sans-serif',
              fontSize: '18px',
              fontWeight: 600,
              color: '#1C1917',
              margin: 0,
            }}
          >
            Zeynos Shawarma Menu
          </h4>
          <p
            style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: '14px',
              color: '#44403C',
              lineHeight: 1.5,
              marginTop: '4px',
              marginBottom: 0,
            }}
          >
            Signatur shawarma med sprode fritter og din favorit dip.
          </p>

          {/* Price + CTA row */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '16px' }}>
            <span
              style={{
                fontFamily: 'Montserrat, sans-serif',
                fontSize: '22px',
                fontWeight: 700,
                color: '#F4A261',
              }}
            >
              119,-
            </span>
            <button
              onClick={() =>
                addToCart({
                  id: 'shawarma-menu',
                  name: 'Zeynos Shawarma Menu',
                  price: 119,
                  qty: 1,
                  imagePlaceholder: 'shawarma',
                } as any)
              }
              style={{
                borderRadius: '9999px',
                padding: '10px 24px',
                fontWeight: 600,
                background: '#E63946',
                color: '#ffffff',
                fontFamily: 'Inter, sans-serif',
                fontSize: '14px',
                border: 'none',
                cursor: 'pointer',
              }}
            >
              Laeg i kurv
            </button>
          </div>
        </div>
      </div>
    </main>
  )
}
