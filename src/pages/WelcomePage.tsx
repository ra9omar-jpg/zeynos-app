import { useState, useEffect } from 'react'
import { useStore } from '../store'

export default function WelcomePage() {
  const { setUser, setPage } = useStore()
  const [phase, setPhase] = useState<'splash' | 'login'>('splash')
  const [phone, setPhone] = useState('')

  useEffect(() => {
    if (phase === 'splash') {
      const t = setTimeout(() => setPhase('login'), 2200)
      return () => clearTimeout(t)
    }
  }, [phase])

  if (phase === 'splash') {
    return (
      <div style={{
        minHeight: '100dvh',
        backgroundColor: '#FFFFFF',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 0,
      }}>
        <div
          className="animate-popIn"
          style={{ animationDuration: '0.7s', animationFillMode: 'both' }}
        >
          <img
            src="/logo.png"
            alt="Zeynos Kebab"
            style={{ width: 200, height: 'auto', objectFit: 'contain' }}
          />
        </div>
        <div
          className="animate-fadeIn"
          style={{
            fontFamily: 'Poppins, sans-serif',
            fontSize: 11,
            color: '#B8A9A4',
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            marginTop: 16,
            animationDelay: '0.4s',
            animationFillMode: 'both',
          }}
        >
          den bedste street food i byen
        </div>
      </div>
    )
  }

  function handleLogin(e: React.FormEvent) {
    e.preventDefault()
    if (phone.replace(/\D/g, '').length < 8) return
    setUser({ name: 'Yasin', phone, stamps: 3, totalOrders: 7 })
    setPage('home')
  }

  return (
    <div style={{
      minHeight: '100dvh',
      backgroundColor: '#FFFFFF',
      display: 'flex',
      flexDirection: 'column',
      padding: '48px 24px 32px',
    }}>
      <div style={{ flex: 1 }}>
        <div style={{ marginBottom: 48 }}>
          <div style={{
            fontFamily: 'Poppins, sans-serif',
            fontWeight: 800,
            fontSize: 30,
            color: '#1A1A1A',
            letterSpacing: '-0.02em',
            marginBottom: 12,
          }}>
            Velkommen til zeynos
          </div>
          <div style={{
            fontFamily: 'Poppins, sans-serif',
            fontSize: 15,
            color: '#6B5E58',
            lineHeight: 1.6,
          }}>
            Indtast dit telefonnummer for at logge ind eller oprette en profil.
          </div>
        </div>

        <form onSubmit={handleLogin}>
          <label style={{
            display: 'block',
            fontFamily: 'Poppins, sans-serif',
            fontSize: 11,
            fontWeight: 600,
            color: '#6B5E58',
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            marginBottom: 8,
          }}>
            Mobilnummer
          </label>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            border: '1.5px solid #E5DDD9',
            borderRadius: 12,
            overflow: 'hidden',
            backgroundColor: '#FAFAF9',
            marginBottom: 16,
          }}>
            <div style={{
              padding: '14px 16px',
              fontFamily: 'Poppins, sans-serif',
              fontSize: 15,
              color: '#1A1A1A',
              borderRight: '1.5px solid #E5DDD9',
              fontWeight: 500,
            }}>
              🇩🇰 +45
            </div>
            <input
              type="tel"
              value={phone}
              onChange={e => setPhone(e.target.value)}
              placeholder="00 00 00 00"
              style={{
                flex: 1,
                padding: '14px 16px',
                border: 'none',
                outline: 'none',
                fontFamily: 'Poppins, sans-serif',
                fontSize: 15,
                color: '#1A1A1A',
                backgroundColor: 'transparent',
              }}
            />
          </div>
        </form>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <button
          onClick={handleLogin as unknown as React.MouseEventHandler}
          style={{
            width: '100%',
            padding: '16px',
            backgroundColor: '#D32F2F',
            color: '#FFFFFF',
            border: 'none',
            borderRadius: 9999,
            fontFamily: 'Poppins, sans-serif',
            fontWeight: 700,
            fontSize: 16,
            cursor: 'pointer',
          }}
        >
          Send kode
        </button>
        <button
          onClick={() => { setUser({ name: 'Gest', phone: '', stamps: 0, totalOrders: 0 }); setPage('order') }}
          style={{
            width: '100%',
            padding: '16px',
            backgroundColor: 'transparent',
            color: '#1A1A1A',
            border: '1.5px solid #E5DDD9',
            borderRadius: 9999,
            fontFamily: 'Poppins, sans-serif',
            fontWeight: 600,
            fontSize: 16,
            cursor: 'pointer',
          }}
        >
          Fortsæt som gest
        </button>
      </div>
    </div>
  )
}
