import { useStore } from '../store'
import type { Page } from '../types'

const TABS: { page: Page; icon: string; label: string }[] = [
  { page: 'home',    icon: 'home',           label: 'Hjem' },
  { page: 'order',   icon: 'restaurant_menu', label: 'Menu' },
  { page: 'rewards', icon: 'loyalty',        label: 'Rewards' },
  { page: 'treadmill', icon: 'directions_run', label: 'Løb' },
  { page: 'game',    icon: 'sports_esports',  label: 'Game' },
  { page: 'profile', icon: 'person',         label: 'Profil' },
]

const GUEST_TABS: { page: Page; icon: string; label: string }[] = [
  { page: 'order',   icon: 'restaurant_menu', label: 'Menu' },
  { page: 'game',    icon: 'sports_esports',  label: 'Game' },
  { page: 'welcome', icon: 'person',          label: 'Log ind' },
]

export default function BottomNav() {
  const { user, page, setPage, setUser } = useStore()
  const isGuest = user?.name === 'Gest'
  const tabs = isGuest ? GUEST_TABS : TABS

  return (
    <div style={{
      position: 'fixed',
      bottom: 0,
      left: '50%',
      transform: 'translateX(-50%)',
      width: '100%',
      maxWidth: 448,
      backgroundColor: '#FFFFFF',
      borderTop: '1px solid #E5DDD9',
      display: 'flex',
      zIndex: 100,
      paddingBottom: 'env(safe-area-inset-bottom)',
    }}>
      {tabs.map(tab => {
        const active = page === tab.page
        function handleClick() {
          if (isGuest && tab.page === 'welcome') {
            setUser(null)
            setPage('welcome')
          } else {
            setPage(tab.page)
          }
        }
        return (
          <button
            key={tab.page}
            onClick={handleClick}
            style={{
              flex: 1,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '10px 0 8px',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              color: active ? '#D32F2F' : '#B8A9A4',
              gap: 2,
            }}
          >
            <span
              className={active ? 'material-symbols-rounded material-fill' : 'material-symbols-rounded'}
              style={{ fontSize: 22 }}
            >
              {tab.icon}
            </span>
            <span style={{
              fontFamily: 'Poppins, sans-serif',
              fontSize: 10,
              fontWeight: active ? 600 : 400,
            }}>
              {tab.label}
            </span>
          </button>
        )
      })}
    </div>
  )
}
