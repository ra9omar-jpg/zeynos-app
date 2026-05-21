import React from 'react'
import TopBar from '../components/TopBar'
import { useStore } from '../store'

function getLevelIndex(orders: number): number {
  if (orders >= 50) return 3
  if (orders >= 25) return 2
  if (orders >= 10) return 1
  return 0
}

const LEVELS = [
  { name: 'Bronce', icon: 'local_fire_department', color: '#CD7F32', minOrders: 0, maxOrders: 9, desc: 'Stempelkort + 1x Kebab Coins', perks: ['Stempelkort', '10% velkomstbonus'] },
  { name: 'Sølv', icon: 'workspace_premium', color: '#9E9E9E', minOrders: 10, maxOrders: 24, desc: '1.5x Kebab Coins på alle køb', perks: ['1.5x Coins', 'Prioriteret support', 'Sølv-kuponer'] },
  { name: 'Guld', icon: 'star', color: '#FEB300', minOrders: 25, maxOrders: 49, desc: 'Eksklusive tilbud og 2x Coins', perks: ['2x Coins', 'Gratis levering', 'Guld-kuponer', 'Tidlig adgang til deals'] },
  { name: 'Kebab Kongen', icon: 'military_tech', color: '#D32F2F', minOrders: 50, maxOrders: 9999, desc: 'Kongen af Herlev Street Food', perks: ['3x Coins', 'Månedlig gratis menu', 'VIP-deals', 'Personlig betjening'] },
]

const COUPONS = [
  { id: '1', title: 'Gratis Chili Fries', desc: 'Ved køb over 150 kr.', expiry: 'Udløber 30. jun.', cost: 500, badge: 'NY', badgeColor: '#D32F2F' },
  { id: '2', title: '-20% på alle retter', desc: 'Gælder kun 1 gang', expiry: 'Udløber 31. jul.', cost: 900, badge: 'GULD', badgeColor: '#FEB300' },
]

export default function RewardsPage() {
  const { user } = useStore()
  const stamps = user?.stamps ?? 0
  const totalOrders = user?.totalOrders ?? 0
  const points = totalOrders * 89
  const levelIndex = getLevelIndex(totalOrders)

  return (
    <div style={{ backgroundColor: '#FFFFFF', minHeight: '100dvh', paddingBottom: 88, fontFamily: 'Poppins, sans-serif' }}>
      <TopBar title="Rewards" />

      <div style={{ padding: '20px 20px 0' }}>

        {/* Points balance card */}
        <div style={{
          backgroundColor: '#FFFFFF',
          border: '1px solid #E5DDD9',
          borderRadius: 16,
          padding: 24,
          marginBottom: 16,
          boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
        }}>
          <div style={{ fontSize: 11, color: '#6B5E58', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 6 }}>
            Din balance
          </div>
          <div style={{ fontWeight: 900, fontSize: 40, color: '#1A1A1A', lineHeight: 1 }}>
            {points} <span style={{ fontSize: 18, fontWeight: 600 }}>KC</span>
          </div>
          <div style={{
            marginTop: 12,
            display: 'inline-flex',
            alignItems: 'center',
            gap: 6,
            backgroundColor: '#FEB300',
            borderRadius: 9999,
            padding: '5px 12px',
          }}>
            <span className="material-symbols-rounded material-fill" style={{ fontSize: 14, color: '#432c00' }}>military_tech</span>
            <span style={{ fontWeight: 700, fontSize: 12, color: '#432c00' }}>
              {LEVELS[levelIndex].name} Medlem
            </span>
          </div>
        </div>

        {/* Stamp card */}
        <div style={{
          backgroundColor: '#FFFFFF',
          border: '1px solid #E5DDD9',
          borderRadius: 16,
          padding: '18px 20px',
          marginBottom: 16,
          boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 14 }}>
            <span style={{ fontWeight: 700, fontSize: 16, color: '#1A1A1A' }}>Stempelkort</span>
            <span style={{ fontSize: 11, color: '#6B5E58' }}>
              Køb 10 menuer, få 1 gratis &nbsp; {stamps}/10
            </span>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 8 }}>
            {Array.from({ length: 10 }).map((_, i) => (
              <div
                key={i}
                style={{
                  width: 32,
                  height: 32,
                  borderRadius: '50%',
                  backgroundColor: i < stamps ? '#D32F2F' : 'transparent',
                  border: i < stamps ? 'none' : '1.5px solid #E5DDD9',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  justifySelf: 'center',
                }}
              >
                {i < stamps ? (
                  <span className="material-symbols-rounded material-fill" style={{ fontSize: 18, color: '#fff' }}>kebab_dining</span>
                ) : (
                  <span className="material-symbols-rounded" style={{ fontSize: 18, color: '#E5DDD9' }}>kebab_dining</span>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Coupons */}
        <div style={{ marginBottom: 16 }}>
          <div style={{ fontWeight: 700, fontSize: 18, color: '#1A1A1A', marginBottom: 12 }}>
            Dine Kuponer
          </div>
          <div style={{ display: 'flex', gap: 12, overflowX: 'auto', paddingBottom: 4 }} className="hide-scrollbar">
            {COUPONS.map(c => (
              <div key={c.id} style={{
                backgroundColor: '#FFFFFF',
                border: '1px solid #E5DDD9',
                borderRadius: 16,
                minWidth: 200,
                flexShrink: 0,
                overflow: 'hidden',
                boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
              }}>
                {/* Red header stripe */}
                <div style={{
                  backgroundColor: '#D32F2F',
                  padding: '10px 14px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}>
                  <span style={{ fontWeight: 700, fontSize: 14, color: '#fff' }}>{c.title}</span>
                  <span style={{
                    backgroundColor: c.badge === 'GULD' ? '#FEB300' : '#fff',
                    color: c.badge === 'GULD' ? '#432c00' : '#D32F2F',
                    fontSize: 9,
                    fontWeight: 700,
                    padding: '2px 7px',
                    borderRadius: 9999,
                    letterSpacing: '0.08em',
                  }}>
                    {c.badge}
                  </span>
                </div>
                <div style={{ padding: '14px 14px 16px' }}>
                  <div style={{ fontSize: 13, color: '#6B5E58', marginBottom: 4 }}>
                    {c.desc}
                  </div>
                  <div style={{ fontSize: 11, color: '#B8A9A4', marginBottom: 14 }}>
                    {c.expiry}
                  </div>
                  <button style={{
                    backgroundColor: 'transparent',
                    border: '1px solid #E5DDD9',
                    borderRadius: 9999,
                    padding: '8px 16px',
                    fontSize: 11,
                    fontWeight: 700,
                    color: '#D32F2F',
                    cursor: 'pointer',
                    letterSpacing: '0.04em',
                    fontFamily: 'Poppins, sans-serif',
                  }}>
                    Brug {c.cost} KC
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Level journey path */}
        <div style={{
          backgroundColor: '#FFFFFF',
          border: '1px solid #E5DDD9',
          borderRadius: 16,
          padding: '20px 16px',
          marginBottom: 16,
          boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
        }}>
          <div style={{ fontSize: 12, fontWeight: 600, color: '#6B5E58', marginBottom: 16, letterSpacing: '0.05em', textTransform: 'uppercase' }}>
            Din rejse
          </div>
          <div style={{ display: 'flex', alignItems: 'center', position: 'relative' }}>
            {LEVELS.map((lvl, i) => {
              const isActive = i === levelIndex
              const isDone = i < levelIndex
              return (
                <React.Fragment key={lvl.name}>
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, flex: 0 }}>
                    <div style={{
                      width: 44,
                      height: 44,
                      borderRadius: '50%',
                      backgroundColor: isDone || isActive ? lvl.color : '#F5F1EE',
                      border: isActive ? `3px solid ${lvl.color}` : '2px solid #E5DDD9',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      boxShadow: isActive ? `0 0 0 4px ${lvl.color}22` : 'none',
                      transition: 'all 0.2s',
                    }}>
                      <span className="material-symbols-rounded material-fill" style={{ fontSize: 20, color: isDone || isActive ? '#fff' : '#B8A9A4' }}>
                        {lvl.icon}
                      </span>
                    </div>
                    <span style={{ fontSize: 9, fontWeight: isActive ? 700 : 400, color: isActive ? '#1A1A1A' : '#B8A9A4', textAlign: 'center', whiteSpace: 'nowrap' }}>
                      {lvl.name}
                    </span>
                  </div>
                  {i < LEVELS.length - 1 && (
                    <div style={{ flex: 1, height: 3, backgroundColor: i < levelIndex ? LEVELS[i].color : '#E5DDD9', marginTop: -18 }} />
                  )}
                </React.Fragment>
              )
            })}
          </div>
        </div>

        {/* Næste niveau progress */}
        {levelIndex < 3 && (
          <div style={{
            backgroundColor: '#FFFFFF',
            border: '1px solid #E5DDD9',
            borderRadius: 16,
            padding: '16px 20px',
            marginBottom: 16,
            boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10 }}>
              <span style={{ fontWeight: 600, fontSize: 14, color: '#1A1A1A' }}>
                Næste niveau: {LEVELS[levelIndex + 1].name}
              </span>
              <span style={{ fontSize: 12, color: '#6B5E58' }}>
                {LEVELS[levelIndex + 1].minOrders - totalOrders} ordrer tilbage
              </span>
            </div>
            <div style={{ backgroundColor: '#F5F1EE', borderRadius: 9999, height: 8, overflow: 'hidden' }}>
              <div style={{
                height: '100%',
                borderRadius: 9999,
                backgroundColor: LEVELS[levelIndex].color,
                width: `${Math.min(100, ((totalOrders - LEVELS[levelIndex].minOrders) / (LEVELS[levelIndex + 1].minOrders - LEVELS[levelIndex].minOrders)) * 100)}%`,
                transition: 'width 0.5s ease',
              }} />
            </div>
          </div>
        )}

        {/* Current level big card */}
        <div style={{
          background: `linear-gradient(135deg, ${LEVELS[levelIndex].color}18 0%, #fff 60%)`,
          border: `2px solid ${LEVELS[levelIndex].color}`,
          borderRadius: 20,
          padding: '20px 20px',
          marginBottom: 16,
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 16 }}>
            <div style={{
              width: 52,
              height: 52,
              borderRadius: '50%',
              backgroundColor: LEVELS[levelIndex].color,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}>
              <span className="material-symbols-rounded material-fill" style={{ fontSize: 26, color: '#fff' }}>
                {LEVELS[levelIndex].icon}
              </span>
            </div>
            <div>
              <div style={{ fontSize: 10, fontWeight: 600, color: '#6B5E58', letterSpacing: '0.08em', textTransform: 'uppercase' }}>Nuværende niveau</div>
              <div style={{ fontWeight: 800, fontSize: 22, color: '#1A1A1A', lineHeight: 1.2 }}>{LEVELS[levelIndex].name}</div>
            </div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {LEVELS[levelIndex].perks.map(perk => (
              <div key={perk} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <span className="material-symbols-rounded material-fill" style={{ fontSize: 16, color: LEVELS[levelIndex].color }}>check_circle</span>
                <span style={{ fontSize: 13, color: '#1A1A1A', fontWeight: 500 }}>{perk}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Other levels muted */}
        <div style={{ fontWeight: 700, fontSize: 15, color: '#6B5E58', marginBottom: 10 }}>
          Andre niveauer
        </div>
        {LEVELS.filter((_, i) => i !== levelIndex).map(lvl => (
          <div key={lvl.name} style={{
            backgroundColor: '#FAFAF9',
            border: '1px solid #E5DDD9',
            borderRadius: 14,
            padding: '14px 16px',
            marginBottom: 8,
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            opacity: 0.7,
          }}>
            <div style={{
              width: 36,
              height: 36,
              borderRadius: '50%',
              backgroundColor: '#F5F1EE',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}>
              <span className="material-symbols-rounded material-fill" style={{ fontSize: 18, color: lvl.color }}>
                {lvl.icon}
              </span>
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 700, fontSize: 13, color: '#1A1A1A' }}>{lvl.name}</div>
              <div style={{ fontSize: 11, color: '#6B5E58', marginTop: 1 }}>{lvl.desc}</div>
            </div>
            <span style={{ fontSize: 10, color: '#B8A9A4', whiteSpace: 'nowrap' }}>{lvl.minOrders}+ ordrer</span>
          </div>
        ))}

      </div>
    </div>
  )
}
