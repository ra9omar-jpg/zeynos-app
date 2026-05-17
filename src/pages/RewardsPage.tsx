import TopBar from '../components/TopBar'
import { useStore } from '../store'

const TOTAL_STAMPS = 9

const historyEntries = [
  { label: 'Shawarma Menu — +1 stempel', time: 'I dag 14:32' },
  { label: 'Durum Kebab — +1 stempel', time: 'I går 19:15' },
  { label: 'Zeynos Special Menu — +1 stempel', time: '3 dage siden' },
  { label: 'Gratis Shawarma — Brugt', time: '1 uge siden' },
]

export default function RewardsPage() {
  const { user, setPage } = useStore()
  const stamps = user?.stamps ?? 0
  const remaining = TOTAL_STAMPS - stamps
  const stampsComplete = stamps >= TOTAL_STAMPS

  return (
    <div className="min-h-screen pb-28" style={{ backgroundColor: '#FAF8F5', color: '#1C1917' }}>
      <TopBar title="Din Bonus" />

      {/* Section 1 — Header */}
      <div className="px-5 pt-4 mb-5">
        <h2
          className="font-headline text-headline-lg"
          style={{ color: '#1C1917' }}
        >
          Din Loyalitet
        </h2>
        <p className="text-body-md mt-1" style={{ color: '#78716C' }}>Optjen belønninger med hver ordre.</p>
      </div>

      {/* Section 2 — Stamp Card */}
      <div
        className="rounded-[24px] p-6 mx-5 mb-4 relative overflow-hidden"
        style={{
          backgroundColor: '#FFFFFF',
          border: '1px solid rgba(0,0,0,0.08)',
          boxShadow: '0 1px 6px rgba(0,0,0,0.05)',
        }}
      >
        {/* Decorative soft tint */}
        <div
          className="absolute -top-10 -right-10 w-32 h-32 rounded-full blur-[40px] pointer-events-none"
          style={{ backgroundColor: 'rgba(230,57,70,0.08)' }}
        />

        {/* Content */}
        <div className="relative z-10">
          {/* Header row */}
          <div className="flex items-center gap-3 mb-1">
            <span
              style={{ fontFamily: 'Montserrat, sans-serif', fontSize: '22px', fontWeight: 600, lineHeight: '28px', color: '#1C1917' }}
            >
              Shawarma Kort
            </span>
            <span
              className="rounded-full px-3 py-1"
              style={{ backgroundColor: '#F5F2EF', color: '#78716C', fontSize: '11px', lineHeight: '16px' }}
            >
              Stamkunde
            </span>
          </div>

          {/* Sub */}
          <p className="text-body-md" style={{ color: '#C0920A' }}>9 køb = 1 gratis shawarma</p>

          {/* Stamp grid */}
          <div className="grid grid-cols-9 gap-2 mt-5">
            {Array.from({ length: TOTAL_STAMPS }).map((_, i) => {
              const earned = i < stamps
              return earned ? (
                <div
                  key={i}
                  className="w-8 h-8 rounded-full flex items-center justify-center"
                  style={{ backgroundColor: '#E63946' }}
                >
                  <span className="material-symbols-outlined text-white" style={{ fontSize: '16px' }}>done</span>
                </div>
              ) : (
                <div
                  key={i}
                  className="w-8 h-8 rounded-full border border-dashed"
                  style={{ borderColor: 'rgba(0,0,0,0.15)', backgroundColor: '#F0EDE9' }}
                />
              )
            })}
          </div>

          {/* Completion message */}
          {stampsComplete && (
            <p
              className="mt-3 font-headline"
              style={{ color: '#C4520A', fontSize: '14px', fontWeight: 700, letterSpacing: '0.05em' }}
            >
              GRATIS SHAWARMA KLAR!
            </p>
          )}
        </div>
      </div>

      {/* Section 3 — Flash Deal Banner */}
      <div
        className="rounded-[24px] p-5 mx-5 mb-4 relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #E63946 0%, #F4A261 100%)' }}
      >
        <p
          className="text-white"
          style={{ fontFamily: 'Montserrat, sans-serif', fontSize: '14px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.1em' }}
        >
          Næste milepæl
        </p>
        <p
          className="text-white mt-1"
          style={{ fontFamily: 'Montserrat, sans-serif', fontSize: '24px', fontWeight: 700, lineHeight: '30px' }}
        >
          Gratis Shawarma
        </p>
        <p className="text-white/90 text-body-md mt-2">
          Optjen {remaining} mere {remaining === 1 ? 'stempel' : 'stempler'} og få en gratis shawarma til din næste besøg.
        </p>
        <button
          onClick={() => setPage('order')}
          className="mt-3 bg-white rounded-full px-6 py-2.5 active:scale-95 transition-transform"
          style={{ color: '#131313', fontFamily: 'Montserrat, sans-serif', fontWeight: 700, fontSize: '14px' }}
        >
          Bestil nu
        </button>
      </div>

      {/* Section 4 — Bonus History */}
      <div className="px-5 mb-4">
        <p
          className="mb-3"
          style={{ fontFamily: 'Montserrat, sans-serif', fontSize: '18px', fontWeight: 600, lineHeight: '24px', color: '#1C1917' }}
        >
          Historik
        </p>
        <ul>
          {historyEntries.map((entry, i) => (
            <li
              key={i}
              className="flex items-center justify-between py-3"
              style={{ borderBottom: '1px solid rgba(0,0,0,0.06)' }}
            >
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined" style={{ fontSize: '12px', color: '#E63946' }}>fiber_manual_record</span>
                <span className="text-body-md" style={{ color: '#1C1917' }}>{entry.label}</span>
              </div>
              <span style={{ fontSize: '11px', lineHeight: '16px', color: '#78716C' }}>
                {entry.time}
              </span>
            </li>
          ))}
        </ul>
      </div>

      {/* Section 5 — Birthday Reward */}
      <div
        className="rounded-[24px] p-5 mx-5 mb-4 flex items-center gap-4"
        style={{
          backgroundColor: '#FFFFFF',
          border: '1px solid rgba(0,0,0,0.08)',
          boxShadow: '0 1px 6px rgba(0,0,0,0.05)',
        }}
      >
        <span className="material-symbols-outlined" style={{ fontSize: '30px', color: '#C0920A' }}>cake</span>
        <div className="flex-1 min-w-0">
          <p
            style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 600, fontSize: '15px', lineHeight: '20px', color: '#1C1917' }}
          >
            Fødselsdagsbonus
          </p>
          <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '14px', lineHeight: '20px', color: '#78716C', marginTop: '2px' }}>
            Registrer din fødselsdag for en gratis drik
          </p>
        </div>
        <button
          onClick={() => alert('Kommer snart!')}
          className="shrink-0 active:opacity-70 transition-opacity"
          style={{ fontFamily: 'Inter, sans-serif', fontSize: '14px', fontWeight: 500, color: '#E63946' }}
        >
          Tilmeld
        </button>
      </div>
    </div>
  )
}
