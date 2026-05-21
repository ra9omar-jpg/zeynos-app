import { useState, useEffect } from 'react'
import TopBar from '../components/TopBar'
import { useStore } from '../store'

const STATUSES = [
  { key: 'waiting', label: 'Afventer accept', icon: 'schedule' },
  { key: 'accepted', label: 'Accepteret', icon: 'check_circle' },
  { key: 'preparing', label: 'Under tilberedning', icon: 'outdoor_grill' },
  { key: 'ready', label: 'Klar til afhentning', icon: 'storefront' },
]

export default function OrderStatusPage() {
  const { setPage } = useStore()
  const [currentStep, setCurrentStep] = useState(0)

  useEffect(() => {
    if (currentStep >= STATUSES.length - 1) return
    const t = setTimeout(() => setCurrentStep(s => s + 1), 3000)
    return () => clearTimeout(t)
  }, [currentStep])

  const estimatedTime = Math.max(0, 15 - currentStep * 5)
  const isDone = currentStep === STATUSES.length - 1

  return (
    <div style={{ backgroundColor: '#FFFFFF', minHeight: '100dvh', fontFamily: 'Poppins, sans-serif' }}>
      <TopBar title="Ordre Status" />

      <div style={{ padding: '32px 20px 0' }}>

        {/* Status hero */}
        <div style={{ textAlign: 'center', marginBottom: 40 }}>
          <div style={{
            width: 80,
            height: 80,
            borderRadius: '50%',
            backgroundColor: isDone ? '#D32F2F' : '#F5F1EE',
            border: `2px solid ${isDone ? '#D32F2F' : '#E5DDD9'}`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 16px',
            transition: 'all 0.4s ease',
          }}>
            <span className="material-symbols-rounded material-fill" style={{ fontSize: 40, color: isDone ? '#fff' : '#D32F2F' }}>
              {STATUSES[currentStep].icon}
            </span>
          </div>
          <div style={{ fontWeight: 800, fontSize: 22, color: '#1A1A1A', marginBottom: 6 }}>
            {STATUSES[currentStep].label}
          </div>
          {!isDone && (
            <div style={{ fontSize: 13, color: '#6B5E58' }}>
              Estimeret ventetid: {estimatedTime} min
            </div>
          )}
          {isDone && (
            <div style={{ fontSize: 13, color: '#FEB300', fontWeight: 600 }}>
              Din ordre er klar -- kom og hent den
            </div>
          )}
        </div>

        {/* Progress steps */}
        <div style={{
          backgroundColor: '#FFFFFF',
          border: '1px solid #E5DDD9',
          borderRadius: 16,
          padding: '20px 20px',
          marginBottom: 24,
          boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
        }}>
          {STATUSES.map((status, i) => (
            <div key={status.key} style={{
              display: 'flex',
              alignItems: 'center',
              gap: 14,
              paddingBottom: i < STATUSES.length - 1 ? 20 : 0,
              position: 'relative',
            }}>
              {/* Connector line */}
              {i < STATUSES.length - 1 && (
                <div style={{
                  position: 'absolute',
                  left: 17,
                  top: 36,
                  width: 2,
                  height: 20,
                  backgroundColor: i < currentStep ? '#D32F2F' : '#E5DDD9',
                  transition: 'background-color 0.4s ease',
                }} />
              )}

              {/* Step circle */}
              <div style={{
                width: 36,
                height: 36,
                borderRadius: '50%',
                backgroundColor: i <= currentStep ? '#D32F2F' : 'transparent',
                border: i <= currentStep ? 'none' : '2px solid #E5DDD9',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
                transition: 'all 0.4s ease',
              }}>
                {i < currentStep ? (
                  <span className="material-symbols-rounded material-fill" style={{ fontSize: 18, color: '#fff' }}>check</span>
                ) : (
                  <span className="material-symbols-rounded" style={{ fontSize: 18, color: i === currentStep ? '#fff' : '#B8A9A4' }}>{status.icon}</span>
                )}
              </div>

              {/* Step label */}
              <span style={{
                fontFamily: 'Poppins, sans-serif',
                fontSize: 15,
                fontWeight: i === currentStep ? 700 : 400,
                color: i <= currentStep ? '#1A1A1A' : '#B8A9A4',
                transition: 'color 0.4s ease',
              }}>
                {status.label}
              </span>
            </div>
          ))}
        </div>

        {/* Back to home button when done */}
        {isDone && (
          <button
            onClick={() => setPage('home')}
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
            Tilbage til forsiden
          </button>
        )}

      </div>
    </div>
  )
}
