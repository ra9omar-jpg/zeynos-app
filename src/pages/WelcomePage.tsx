import { useState } from 'react'
import { useStore } from '../store'

type Step = 0 | 1

export default function WelcomePage() {
  const store = useStore()
  const [step, setStep] = useState<Step>(0)
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')

  function handleContinue() {
    if (!name.trim() || !phone.trim()) return
    store.setUser({ name: name.trim(), phone: phone.trim(), stamps: 0, totalOrders: 0 })
    store.setPage('home')
  }

  if (step === 0) {
    return (
      <div
        style={{
          minHeight: '100dvh',
          backgroundColor: '#FAF8F5',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '0 24px',
        }}
      >
        {/* Logo circle */}
        <div
          style={{
            width: 96,
            height: 96,
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #E63946 0%, #f4844a 60%, #f4a261 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 0 32px rgba(230, 57, 70, 0.45)',
            flexShrink: 0,
          }}
        >
          <span
            style={{
              fontFamily: "'Montserrat', sans-serif",
              fontWeight: 700,
              fontSize: 40,
              color: '#ffffff',
              lineHeight: 1,
              userSelect: 'none',
            }}
          >
            Z
          </span>
        </div>

        {/* Brand name */}
        <p
          style={{
            fontFamily: "'Montserrat', sans-serif",
            fontWeight: 700,
            fontSize: 32,
            color: '#E63946',
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            marginTop: 24,
            marginBottom: 0,
            textAlign: 'center',
          }}
        >
          ZEYNOS KEBAB
        </p>

        {/* Tagline */}
        <p
          style={{
            fontFamily: "'Inter', sans-serif",
            fontWeight: 400,
            fontSize: 16,
            color: '#78716C',
            marginTop: 8,
            marginBottom: 0,
            textAlign: 'center',
          }}
        >
          Den ægte smag fra Herlev
        </p>

        {/* Primary button */}
        <button
          onClick={() => setStep(1)}
          style={{
            width: '100%',
            maxWidth: 400,
            marginTop: 40,
            padding: '16px 0',
            backgroundColor: '#E63946',
            color: '#ffffff',
            fontFamily: "'Montserrat', sans-serif",
            fontWeight: 700,
            fontSize: 16,
            border: 'none',
            borderRadius: 9999,
            cursor: 'pointer',
            letterSpacing: '0.04em',
          }}
        >
          Kom i gang
        </button>

        {/* Secondary button */}
        <button
          onClick={() => setStep(1)}
          style={{
            marginTop: 12,
            background: 'none',
            border: 'none',
            color: '#E63946',
            fontFamily: "'Inter', sans-serif",
            fontWeight: 400,
            fontSize: 15,
            cursor: 'pointer',
            padding: '8px 0',
          }}
        >
          Allerede kunde? Log ind
        </button>

        {/* Demo shortcut */}
        <button
          onClick={() => {
            store.setUser({ name: 'Sara', phone: '+45 12 34 56 78', stamps: 6, totalOrders: 14 })
            store.setPage('home')
          }}
          style={{
            marginTop: 32,
            padding: '10px 24px',
            background: 'rgba(0,0,0,0.05)',
            border: '1px solid rgba(0,0,0,0.12)',
            borderRadius: 9999,
            color: '#78716C',
            fontFamily: "'Inter', sans-serif",
            fontWeight: 400,
            fontSize: 13,
            cursor: 'pointer',
            letterSpacing: '0.02em',
          }}
        >
          Demo: Log ind som Sara
        </button>
      </div>
    )
  }

  // Step 1 — Create profile
  return (
    <div
      style={{
        minHeight: '100dvh',
        backgroundColor: '#FAF8F5',
        display: 'flex',
        flexDirection: 'column',
        padding: '0 24px 40px',
        color: '#1C1917',
      }}
    >
      {/* Back arrow */}
      <button
        onClick={() => setStep(0)}
        style={{
          alignSelf: 'flex-start',
          marginTop: 52,
          marginBottom: 32,
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          padding: 0,
          display: 'flex',
          alignItems: 'center',
          color: '#1C1917',
        }}
        aria-label="Tilbage"
      >
        <span
          className="material-symbols-outlined"
          style={{ fontSize: 28 }}
        >
          arrow_back
        </span>
      </button>

      {/* Title */}
      <h1
        style={{
          fontFamily: "'Montserrat', sans-serif",
          fontWeight: 700,
          fontSize: 28,
          color: '#1C1917',
          margin: 0,
          lineHeight: 1.2,
        }}
      >
        Lav din profil
      </h1>

      {/* Subtitle */}
      <p
        style={{
          fontFamily: "'Inter', sans-serif",
          fontWeight: 400,
          fontSize: 15,
          color: '#78716C',
          marginTop: 8,
          marginBottom: 0,
        }}
      >
        Fa adgang til stempelkort og spillerboard.
      </p>

      {/* Name field */}
      <div style={{ marginTop: 36, display: 'flex', flexDirection: 'column', gap: 8 }}>
        <label
          htmlFor="welcome-name"
          style={{
            fontFamily: "'Inter', sans-serif",
            fontWeight: 500,
            fontSize: 13,
            color: '#78716C',
            letterSpacing: '0.04em',
          }}
        >
          Dit navn
        </label>
        <input
          id="welcome-name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Yasin"
          autoComplete="given-name"
          style={{
            backgroundColor: '#F0EDE9',
            border: '1px solid rgba(0,0,0,0.15)',
            borderRadius: 12,
            padding: '12px 16px',
            fontSize: 16,
            fontFamily: "'Inter', sans-serif",
            color: '#1C1917',
            outline: 'none',
            transition: 'border-color 0.15s',
            width: '100%',
            boxSizing: 'border-box',
          }}
          onFocus={(e) => { e.currentTarget.style.borderColor = '#E9C46A' }}
          onBlur={(e) => { e.currentTarget.style.borderColor = 'rgba(0,0,0,0.15)' }}
        />
      </div>

      {/* Phone field */}
      <div style={{ marginTop: 20, display: 'flex', flexDirection: 'column', gap: 8 }}>
        <label
          htmlFor="welcome-phone"
          style={{
            fontFamily: "'Inter', sans-serif",
            fontWeight: 500,
            fontSize: 13,
            color: '#78716C',
            letterSpacing: '0.04em',
          }}
        >
          Mobilnummer
        </label>
        <input
          id="welcome-phone"
          type="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="+45 12 34 56 78"
          autoComplete="tel"
          style={{
            backgroundColor: '#F0EDE9',
            border: '1px solid rgba(0,0,0,0.15)',
            borderRadius: 12,
            padding: '12px 16px',
            fontSize: 16,
            fontFamily: "'Inter', sans-serif",
            color: '#1C1917',
            outline: 'none',
            transition: 'border-color 0.15s',
            width: '100%',
            boxSizing: 'border-box',
          }}
          onFocus={(e) => { e.currentTarget.style.borderColor = '#E9C46A' }}
          onBlur={(e) => { e.currentTarget.style.borderColor = 'rgba(0,0,0,0.15)' }}
        />
      </div>

      {/* Continue button */}
      <button
        onClick={handleContinue}
        disabled={!name.trim() || !phone.trim()}
        style={{
          marginTop: 24,
          padding: '16px 0',
          backgroundColor: !name.trim() || !phone.trim() ? 'rgba(230, 57, 70, 0.35)' : '#E63946',
          color: !name.trim() || !phone.trim() ? 'rgba(255,255,255,0.4)' : '#ffffff',
          fontFamily: "'Montserrat', sans-serif",
          fontWeight: 700,
          fontSize: 16,
          border: 'none',
          borderRadius: 9999,
          cursor: !name.trim() || !phone.trim() ? 'not-allowed' : 'pointer',
          letterSpacing: '0.04em',
          transition: 'background-color 0.15s, color 0.15s',
        }}
      >
        Fortsæt
      </button>
    </div>
  )
}
