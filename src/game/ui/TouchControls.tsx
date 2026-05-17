import React, { useEffect } from 'react'

// Global touch input state that GameCanvas merges into its inputRef each frame.
// Using a plain object on window avoids prop-drilling through GameCanvas.
declare global {
  interface Window {
    _touchInput: {
      left: boolean
      right: boolean
      jump: boolean
      jumpJustPressed: boolean
    }
  }
}

// Initialise once so it always exists when GameCanvas reads it
if (!window._touchInput) {
  window._touchInput = { left: false, right: false, jump: false, jumpJustPressed: false }
}

interface TouchControlsProps {
  visible: boolean
}

export default function TouchControls({ visible }: TouchControlsProps) {
  // Reset all touch state when controls become invisible (game not playing)
  useEffect(() => {
    if (!visible) {
      window._touchInput.left = false
      window._touchInput.right = false
      window._touchInput.jump = false
      window._touchInput.jumpJustPressed = false
    }
  }, [visible])

  if (!visible) return null

  const handleStart = (key: 'left' | 'right' | 'jump') => (e: React.TouchEvent) => {
    e.preventDefault()
    if (key === 'jump') {
      window._touchInput.jump = true
      window._touchInput.jumpJustPressed = true
    } else {
      window._touchInput[key] = true
    }
  }

  const handleEnd = (key: 'left' | 'right' | 'jump') => (e: React.TouchEvent) => {
    e.preventDefault()
    if (key === 'jump') {
      window._touchInput.jump = false
    } else {
      window._touchInput[key] = false
    }
  }

  const btnBase: React.CSSProperties = {
    width: 72,
    height: 72,
    borderRadius: '50%',
    background: 'rgba(249, 115, 22, 0.75)',
    border: '3px solid rgba(255,255,255,0.4)',
    color: '#fff',
    fontSize: 28,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    userSelect: 'none',
    WebkitUserSelect: 'none',
    touchAction: 'none',
    cursor: 'pointer',
    fontFamily: 'monospace',
    WebkitTapHighlightColor: 'transparent',
  }

  const jumpBtn: React.CSSProperties = {
    ...btnBase,
    width: 80,
    height: 80,
    fontSize: 16,
    fontWeight: 'bold',
    letterSpacing: '0.05em',
    background: 'rgba(220, 38, 38, 0.85)',
  }

  return (
    <div
      style={{
        position: 'fixed',
        bottom: 0,
        left: 0,
        right: 0,
        height: 120,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingBottom: 'env(safe-area-inset-bottom)',
        paddingLeft: 20,
        paddingRight: 24,
        pointerEvents: 'none',
        zIndex: 200,
      }}
    >
      {/* Left side: move buttons */}
      <div style={{ display: 'flex', gap: 14, pointerEvents: 'all' }}>
        <div
          style={btnBase}
          onTouchStart={handleStart('left')}
          onTouchEnd={handleEnd('left')}
          onTouchCancel={handleEnd('left')}
        >
          {'◀'}
        </div>
        <div
          style={btnBase}
          onTouchStart={handleStart('right')}
          onTouchEnd={handleEnd('right')}
          onTouchCancel={handleEnd('right')}
        >
          {'▶'}
        </div>
      </div>

      {/* Right side: jump button */}
      <div style={{ pointerEvents: 'all' }}>
        <div
          style={jumpBtn}
          onTouchStart={handleStart('jump')}
          onTouchEnd={handleEnd('jump')}
          onTouchCancel={handleEnd('jump')}
        >
          HOP
        </div>
      </div>
    </div>
  )
}
