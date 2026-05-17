import { useState } from 'react'
import TopBar from '../components/TopBar'
import { useStore } from '../store'

export default function AdminPage() {
  const { setPage } = useStore()
  const [showPushComposer, setShowPushComposer] = useState(false)
  const [pushMessage, setPushMessage] = useState('')

  return (
    <main className="min-h-screen overflow-y-auto pb-28" style={{ backgroundColor: '#FAF8F5' }}>
      <TopBar onBack={() => setPage('home')} />

      <div className="px-5 pt-4">

        {/* Section 1 — Header */}
        <div className="flex items-center gap-3 mb-5">
          <span
            className="material-symbols-outlined material-fill"
            style={{ fontSize: '32px', color: '#E63946' }}
          >
            admin_panel_settings
          </span>
          <h2
            className="font-headline"
            style={{ fontSize: '28px', fontWeight: 700, lineHeight: '34px', color: '#1C1917' }}
          >
            Admin Dashboard
          </h2>
        </div>

        {/* Section 1 — Stats Grid */}
        <div className="grid grid-cols-2 gap-3 mt-5 mb-5">

          {/* App-brugere */}
          <div
            className="rounded-[20px] p-4"
            style={{ backgroundColor: '#FFFFFF', border: '1px solid rgba(0,0,0,0.08)', boxShadow: '0 1px 6px rgba(0,0,0,0.05)' }}
          >
            <span className="material-symbols-outlined text-[20px]" style={{ color: '#78716C' }}>
              group
            </span>
            <p className="text-body-md mt-2 mb-1" style={{ color: '#78716C' }}>App-brugere</p>
            <p
              className="font-headline font-bold"
              style={{ fontSize: '28px', lineHeight: '34px', color: '#E63946' }}
            >
              438
            </p>
          </div>

          {/* Ordrer i dag */}
          <div
            className="rounded-[20px] p-4"
            style={{ backgroundColor: '#FFFFFF', border: '1px solid rgba(0,0,0,0.08)', boxShadow: '0 1px 6px rgba(0,0,0,0.05)' }}
          >
            <span className="material-symbols-outlined text-[20px]" style={{ color: '#78716C' }}>
              receipt_long
            </span>
            <p className="text-body-md mt-2 mb-1" style={{ color: '#78716C' }}>Ordrer i dag</p>
            <p
              className="font-headline font-bold"
              style={{ fontSize: '28px', lineHeight: '34px', color: '#C0920A' }}
            >
              27
            </p>
          </div>

          {/* Push åbnet */}
          <div
            className="rounded-[20px] p-4"
            style={{ backgroundColor: '#FFFFFF', border: '1px solid rgba(0,0,0,0.08)', boxShadow: '0 1px 6px rgba(0,0,0,0.05)' }}
          >
            <span className="material-symbols-outlined text-[20px]" style={{ color: '#78716C' }}>
              notifications_active
            </span>
            <p className="text-body-md mt-2 mb-1" style={{ color: '#78716C' }}>Push åbnet</p>
            <p
              className="font-headline font-bold"
              style={{ fontSize: '28px', lineHeight: '34px', color: '#C4520A' }}
            >
              62%
            </p>
          </div>

          {/* Aktive stempelkort */}
          <div
            className="rounded-[20px] p-4"
            style={{ backgroundColor: '#FFFFFF', border: '1px solid rgba(0,0,0,0.08)', boxShadow: '0 1px 6px rgba(0,0,0,0.05)' }}
          >
            <span className="material-symbols-outlined text-[20px]" style={{ color: '#78716C' }}>
              loyalty
            </span>
            <p className="text-body-md mt-2 mb-1" style={{ color: '#78716C' }}>Aktive stempelkort</p>
            <p
              className="font-headline font-bold"
              style={{ fontSize: '28px', lineHeight: '34px', color: '#C41830' }}
            >
              191
            </p>
          </div>

        </div>

        {/* Section 2 — Quick Actions Bento */}
        <div className="grid grid-cols-2 gap-3 mb-5">

          {/* Send push */}
          <button
            className="rounded-[20px] p-4 flex flex-col items-center gap-2 active:scale-95 transition-all text-center"
            style={{ backgroundColor: '#FFFFFF', border: '1px solid rgba(0,0,0,0.08)', boxShadow: '0 1px 6px rgba(0,0,0,0.05)' }}
            onClick={() => setShowPushComposer(true)}
          >
            <span className="material-symbols-outlined text-[28px]" style={{ color: '#E63946' }}>
              campaign
            </span>
            <span className="font-label text-label-md" style={{ color: '#1C1917' }}>Send push</span>
          </button>

          {/* Opret flash deal */}
          <button
            className="rounded-[20px] p-4 flex flex-col items-center gap-2 active:scale-95 transition-all text-center"
            style={{ backgroundColor: '#FFFFFF', border: '1px solid rgba(0,0,0,0.08)', boxShadow: '0 1px 6px rgba(0,0,0,0.05)' }}
            onClick={() => alert('Deal oprettet: Gratis cola 17-19!')}
          >
            <span className="material-symbols-outlined text-[28px]" style={{ color: '#C0920A' }}>
              bolt
            </span>
            <span className="font-label text-label-md" style={{ color: '#1C1917' }}>Opret flash deal</span>
          </button>

          {/* Se leaderboard */}
          <button
            className="rounded-[20px] p-4 flex flex-col items-center gap-2 active:scale-95 transition-all text-center"
            style={{ backgroundColor: '#FFFFFF', border: '1px solid rgba(0,0,0,0.08)', boxShadow: '0 1px 6px rgba(0,0,0,0.05)' }}
            onClick={() => setPage('game')}
          >
            <span className="material-symbols-outlined text-[28px]" style={{ color: '#F4A261' }}>
              leaderboard
            </span>
            <span className="font-label text-label-md" style={{ color: '#1C1917' }}>Se leaderboard</span>
          </button>

          {/* Vælg månedens vinder */}
          <button
            className="rounded-[20px] p-4 flex flex-col items-center gap-2 active:scale-95 transition-all text-center"
            style={{ backgroundColor: '#FFFFFF', border: '1px solid rgba(0,0,0,0.08)', boxShadow: '0 1px 6px rgba(0,0,0,0.05)' }}
            onClick={() => alert('Vinder: Yasin med 45.200 point!')}
          >
            <span className="material-symbols-outlined text-[28px]" style={{ color: '#E63946' }}>
              workspace_premium
            </span>
            <span className="font-label text-label-md" style={{ color: '#1C1917' }}>Vælg månedens vinder</span>
          </button>

        </div>

        {/* Section 3 — Push Composer */}
        {showPushComposer && (
          <div className="mb-5">
            <div className="flex justify-end mb-2">
              <button
                className="font-label text-label-md"
                style={{ color: '#E63946' }}
                onClick={() => setShowPushComposer(false)}
              >
                Luk
              </button>
            </div>

            <div
              className="rounded-[20px] p-5 relative overflow-hidden"
              style={{ backgroundColor: '#FFFFFF', border: '1px solid rgba(0,0,0,0.08)', boxShadow: '0 1px 6px rgba(0,0,0,0.05)' }}
            >
              {/* Decorative icon */}
              <span
                className="material-symbols-outlined absolute top-3 right-3 opacity-10"
                style={{ fontSize: '96px', color: '#1C1917' }}
              >
                chat
              </span>

              {/* Header */}
              <div className="flex items-center gap-2 mb-4 relative">
                <span className="material-symbols-outlined text-[20px]" style={{ color: '#E63946' }}>
                  send
                </span>
                <h3
                  className="font-headline"
                  style={{ fontSize: '18px', fontWeight: 600, lineHeight: '24px', color: '#1C1917' }}
                >
                  Ny Push Besked
                </h3>
              </div>

              {/* Textarea */}
              <textarea
                className="w-full rounded-xl p-3 resize-none h-24 focus:outline-none text-body-md"
                style={{
                  backgroundColor: '#F0EDE9',
                  border: '1px solid rgba(0,0,0,0.1)',
                  color: '#1C1917',
                }}
                placeholder="Skriv besked her... f.eks. 'I dag 17–19: Gratis cola til alle app-ordrer'"
                value={pushMessage}
                onChange={(e) => setPushMessage(e.target.value)}
              />

              {/* Bottom row */}
              <div className="flex items-center justify-between mt-3 relative">
                <span
                  className="rounded-full px-3 py-1 font-label text-[12px]"
                  style={{ backgroundColor: '#F5F2EF', color: '#44403C', border: '1px solid rgba(0,0,0,0.08)' }}
                >
                  Alle brugere (438)
                </span>
                <button
                  className="btn-red rounded-full px-5 py-2 font-label text-[12px]"
                  onClick={() => alert('Push besked sendt til 438 brugere!')}
                >
                  Send nu
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Section 4 — Active Deals */}
        <div className="mb-5">
          <h3
            className="font-headline mb-3"
            style={{ fontSize: '18px', fontWeight: 600, lineHeight: '24px', color: '#1C1917' }}
          >
            Aktive Deals
          </h3>

          {/* Deal card */}
          <div
            className="rounded-[20px] p-4 flex items-center justify-between mb-3"
            style={{ backgroundColor: '#FFFFFF', border: '1px solid rgba(0,0,0,0.08)', boxShadow: '0 1px 6px rgba(0,0,0,0.05)' }}
          >
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-[22px]" style={{ color: '#C0920A' }}>
                bolt
              </span>
              <div>
                <p className="text-body-md font-semibold" style={{ color: '#1C1917' }}>Gratis cola 17–19</p>
                <p className="text-sm" style={{ color: '#78716C' }}>Udløber 19:00</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {/* Toggle (display only, active state) */}
              <div className="w-10 h-6 bg-brand-red rounded-full relative flex items-center px-1">
                <div className="w-4 h-4 bg-white rounded-full absolute right-1" />
              </div>
              <span
                className="bg-brand-red/20 text-brand-red text-[11px] font-bold rounded-full px-2 py-0.5 uppercase tracking-wide"
              >
                Aktiv
              </span>
            </div>
          </div>

          {/* Add new deal */}
          <button
            className="w-full text-center font-label text-[12px] rounded-[20px] p-4 border border-dashed active:scale-95 transition-all"
            style={{ borderColor: 'rgba(0,0,0,0.15)', color: '#78716C' }}
            onClick={() => alert('Dealmodul kommer snart!')}
          >
            Tilføj ny deal
          </button>
        </div>

        {/* Section 5 — Recent Orders */}
        <div className="mb-5">
          <h3
            className="font-headline mb-3"
            style={{ fontSize: '18px', fontWeight: 600, lineHeight: '24px', color: '#1C1917' }}
          >
            Seneste Ordrer
          </h3>

          <div
            className="rounded-[20px] overflow-hidden"
            style={{ backgroundColor: '#FFFFFF', border: '1px solid rgba(0,0,0,0.08)', boxShadow: '0 1px 6px rgba(0,0,0,0.05)' }}
          >

            {/* Row 1 */}
            <div className="px-4 py-3 flex items-center justify-between" style={{ borderBottom: '1px solid rgba(0,0,0,0.06)' }}>
              <div>
                <p className="text-body-md font-semibold" style={{ color: '#1C1917' }}>#ZK847 · Yasin</p>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-body-md" style={{ color: '#F4A261' }}>119,-</span>
                <span
                  className="text-[11px] font-bold rounded-full px-2 py-0.5"
                  style={{ backgroundColor: '#DCFCE7', color: '#166534' }}
                >
                  Klar
                </span>
              </div>
            </div>

            {/* Row 2 */}
            <div className="px-4 py-3 flex items-center justify-between" style={{ borderBottom: '1px solid rgba(0,0,0,0.06)' }}>
              <div>
                <p className="text-body-md font-semibold" style={{ color: '#1C1917' }}>#ZK846 · Sara</p>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-body-md" style={{ color: '#F4A261' }}>69,-</span>
                <span
                  className="text-[11px] font-bold rounded-full px-2 py-0.5"
                  style={{ backgroundColor: '#FEF9C3', color: '#854D0E' }}
                >
                  Modtaget
                </span>
              </div>
            </div>

            {/* Row 3 */}
            <div className="px-4 py-3 flex items-center justify-between">
              <div>
                <p className="text-body-md font-semibold" style={{ color: '#1C1917' }}>#ZK845 · Omar</p>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-body-md" style={{ color: '#F4A261' }}>139,-</span>
                <span
                  className="text-[11px] font-bold rounded-full px-2 py-0.5"
                  style={{ backgroundColor: '#DCFCE7', color: '#166534' }}
                >
                  Klar
                </span>
              </div>
            </div>

          </div>
        </div>

      </div>
    </main>
  )
}
