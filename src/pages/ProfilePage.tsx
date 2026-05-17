import { useState } from 'react'
import TopBar from '../components/TopBar'
import { useStore } from '../store'

export default function ProfilePage() {
  const { user, setUser, setPage } = useStore()
  const [notificationsOn, setNotificationsOn] = useState(true)

  const avatarLetter = user ? user.name.charAt(0).toUpperCase() : '?'

  return (
    <div className="min-h-screen pb-28" style={{ backgroundColor: '#FAF8F5' }}>
      <TopBar title="Profil" />

      {/* Section 1 — Avatar / Profile header */}
      <div className="px-5 pt-6 pb-4 flex items-center gap-4">
        {/* Avatar */}
        <div
          className="w-16 h-16 rounded-full flex items-center justify-center text-white font-display text-headline-lg shrink-0"
          style={{
            background: 'linear-gradient(135deg, #E63946 0%, #F4A261 100%)',
          }}
        >
          {avatarLetter}
        </div>

        {/* Info */}
        <div className="flex flex-col gap-1 min-w-0">
          <span
            className="truncate"
            style={{ fontFamily: 'Montserrat, sans-serif', fontSize: '22px', fontWeight: 600, lineHeight: '28px', color: '#1C1917' }}
          >
            {user ? user.name : 'Gæst'}
          </span>
          <span
            style={{ fontFamily: 'Inter, sans-serif', fontSize: '14px', lineHeight: '20px', color: '#78716C' }}
          >
            {user ? user.phone : ''}
          </span>
          <span
            className="self-start rounded-full px-2 py-0.5"
            style={{ fontSize: '11px', lineHeight: '16px', backgroundColor: '#F5F2EF', color: '#C0920A', border: '1px solid rgba(0,0,0,0.08)' }}
          >
            Stamkunde
          </span>
        </div>
      </div>

      {/* Section 2 — Stats row */}
      <div className="grid grid-cols-3 gap-3 mx-5 mb-5">
        {/* Stempler */}
        <div
          className="rounded-[20px] p-4 flex flex-col items-center"
          style={{ backgroundColor: '#FFFFFF', border: '1px solid rgba(0,0,0,0.08)', boxShadow: '0 1px 6px rgba(0,0,0,0.05)' }}
        >
          <span
            className="font-display text-headline-lg"
            style={{ color: '#E63946' }}
          >
            {user ? user.stamps : 0}
          </span>
          <span
            className="mt-1"
            style={{ fontFamily: 'Inter, sans-serif', fontSize: '12px', lineHeight: '16px', color: '#78716C' }}
          >
            Stempler
          </span>
        </div>

        {/* Ordrer */}
        <div
          className="rounded-[20px] p-4 flex flex-col items-center"
          style={{ backgroundColor: '#FFFFFF', border: '1px solid rgba(0,0,0,0.08)', boxShadow: '0 1px 6px rgba(0,0,0,0.05)' }}
        >
          <span
            className="font-display text-headline-lg"
            style={{ color: '#C0920A' }}
          >
            {user ? user.totalOrders : 0}
          </span>
          <span
            className="mt-1"
            style={{ fontFamily: 'Inter, sans-serif', fontSize: '12px', lineHeight: '16px', color: '#78716C' }}
          >
            Ordrer
          </span>
        </div>

        {/* Rang */}
        <div
          className="rounded-[20px] p-4 flex flex-col items-center"
          style={{ backgroundColor: '#FFFFFF', border: '1px solid rgba(0,0,0,0.08)', boxShadow: '0 1px 6px rgba(0,0,0,0.05)' }}
        >
          <span
            className="font-display text-headline-lg"
            style={{ color: '#F4A261' }}
          >
            #--
          </span>
          <span
            className="mt-1"
            style={{ fontFamily: 'Inter, sans-serif', fontSize: '12px', lineHeight: '16px', color: '#78716C' }}
          >
            Rang
          </span>
        </div>
      </div>

      {/* Section 3 — Menu list */}
      <div className="mx-5 space-y-2">

        {/* Ordrehistorik */}
        <button
          className="rounded-[20px] px-4 py-4 flex items-center justify-between w-full active:scale-[0.98] transition-transform"
          style={{ backgroundColor: '#FFFFFF', border: '1px solid rgba(0,0,0,0.08)', boxShadow: '0 1px 6px rgba(0,0,0,0.05)' }}
          onClick={() => alert('Historik kommer snart!')}
        >
          <div className="flex items-center gap-3">
            <span className="material-symbols-outlined" style={{ fontSize: '22px', color: '#E63946' }}>receipt_long</span>
            <span
              style={{ fontFamily: 'Inter, sans-serif', fontSize: '15px', lineHeight: '20px', color: '#1C1917' }}
            >
              Ordrehistorik
            </span>
          </div>
          <span className="material-symbols-outlined" style={{ fontSize: '20px', color: '#C4B0AE' }}>chevron_right</span>
        </button>

        {/* Notifikationer */}
        <div
          className="rounded-[20px] px-4 py-4 flex items-center justify-between active:scale-[0.98] transition-transform"
          style={{ backgroundColor: '#FFFFFF', border: '1px solid rgba(0,0,0,0.08)', boxShadow: '0 1px 6px rgba(0,0,0,0.05)' }}
        >
          <div className="flex items-center gap-3">
            <span className="material-symbols-outlined" style={{ fontSize: '22px', color: '#F4A261' }}>notifications</span>
            <span
              style={{ fontFamily: 'Inter, sans-serif', fontSize: '15px', lineHeight: '20px', color: '#1C1917' }}
            >
              Notifikationer
            </span>
          </div>
          {/* Toggle */}
          <button
            onClick={() => setNotificationsOn(prev => !prev)}
            aria-label="Skift notifikationer"
            className="relative w-12 h-6 rounded-full transition-colors duration-200 shrink-0"
            style={{
              backgroundColor: notificationsOn ? '#E63946' : '#F0EDE9',
              border: 'none',
            }}
          >
            <span
              className="absolute top-0.5 w-5 h-5 rounded-full bg-white shadow transition-all duration-200"
              style={{
                left: notificationsOn ? 'calc(100% - 22px)' : '2px',
              }}
            />
          </button>
        </div>

        {/* Fødselsdagsbonus */}
        <button
          className="rounded-[20px] px-4 py-4 flex items-center justify-between w-full active:scale-[0.98] transition-transform"
          style={{ backgroundColor: '#FFFFFF', border: '1px solid rgba(0,0,0,0.08)', boxShadow: '0 1px 6px rgba(0,0,0,0.05)' }}
          onClick={() => alert('Kommer snart!')}
        >
          <div className="flex items-center gap-3">
            <span className="material-symbols-outlined" style={{ fontSize: '22px', color: '#C0920A' }}>cake</span>
            <span
              style={{ fontFamily: 'Inter, sans-serif', fontSize: '15px', lineHeight: '20px', color: '#1C1917' }}
            >
              Fødselsdagsbonus
            </span>
          </div>
          <span
            style={{ fontFamily: 'Inter, sans-serif', fontSize: '14px', fontWeight: 500, color: '#E63946' }}
          >
            Tilmeld
          </span>
        </button>

        {/* Om Zeynos */}
        <button
          className="rounded-[20px] px-4 py-4 flex items-center justify-between w-full active:scale-[0.98] transition-transform"
          style={{ backgroundColor: '#FFFFFF', border: '1px solid rgba(0,0,0,0.08)', boxShadow: '0 1px 6px rgba(0,0,0,0.05)' }}
          onClick={() => alert('Zeynos Kebab, Frederikssundsvej, Herlev. Tlf: 44 91 00 00')}
        >
          <div className="flex items-center gap-3">
            <span className="material-symbols-outlined" style={{ fontSize: '22px', color: '#78716C' }}>info</span>
            <span
              style={{ fontFamily: 'Inter, sans-serif', fontSize: '15px', lineHeight: '20px', color: '#1C1917' }}
            >
              Om Zeynos
            </span>
          </div>
          <span className="material-symbols-outlined" style={{ fontSize: '20px', color: '#C4B0AE' }}>chevron_right</span>
        </button>

        {/* Admin panel — always visible in demo */}
        <button
          className="rounded-[20px] px-4 py-4 flex items-center justify-between w-full active:scale-[0.98] transition-transform"
          style={{ backgroundColor: '#FFFFFF', border: '1px solid rgba(0,0,0,0.08)', boxShadow: '0 1px 6px rgba(0,0,0,0.05)' }}
          onClick={() => setPage('admin')}
        >
          <div className="flex items-center gap-3">
            <span className="material-symbols-outlined" style={{ fontSize: '22px', color: '#DC2626' }}>admin_panel_settings</span>
            <span
              style={{ fontFamily: 'Inter, sans-serif', fontSize: '15px', lineHeight: '20px', color: '#1C1917' }}
            >
              Admin panel
            </span>
          </div>
          <span className="material-symbols-outlined" style={{ fontSize: '20px', color: '#C4B0AE' }}>chevron_right</span>
        </button>
      </div>

      {/* Section 4 — Log ud */}
      <div className="mx-5 mt-4">
        <button
          className="w-full py-4 rounded-full font-headline text-headline-sm active:scale-[0.96] transition-all"
          style={{ border: '1px solid rgba(220,38,38,0.3)', color: '#DC2626', backgroundColor: 'transparent' }}
          onClick={() => {
            setUser(null)
            setPage('welcome')
          }}
        >
          Log ud
        </button>
      </div>
    </div>
  )
}
