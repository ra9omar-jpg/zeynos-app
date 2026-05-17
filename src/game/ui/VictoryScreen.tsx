import React from 'react';

interface VictoryScreenProps {
  score: number;
  reviewsCollected?: number;
  reviews?: number;
  highscore: number;
  onRestart?: () => void;
  onPlayAgain?: () => void;
  onMenu: () => void;
}

const FONT = "'Courier New', monospace";

const btnStyle: React.CSSProperties = {
  background: '#dc2626',
  color: '#facc15',
  border: '4px solid #7f1d1d',
  padding: '10px 24px',
  fontFamily: FONT,
  fontSize: '14px',
  fontWeight: 'bold',
  letterSpacing: '2px',
  cursor: 'pointer',
  textTransform: 'uppercase',
};

const btnSecondaryStyle: React.CSSProperties = {
  ...btnStyle,
  background: '#1e2d45',
  border: '4px solid #facc15',
  color: '#facc15',
};

export default function VictoryScreen({
  score,
  reviewsCollected,
  reviews,
  highscore,
  onRestart,
  onPlayAgain,
  onMenu,
}: VictoryScreenProps) {
  const handleRestart = onPlayAgain ?? onRestart ?? (() => {});
  const collectedCount = reviews ?? reviewsCollected ?? 0;
  const isNewRecord = score > highscore;

  function handleKeyDown(e: React.KeyboardEvent, action: () => void) {
    if (e.key === 'Enter' || e.key === ' ') {
      action();
    }
  }

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        background: 'rgba(0,0,0,0.85)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: FONT,
      }}
    >
      <div
        style={{
          border: '4px solid #0d1829',
          outline: '4px solid #facc15',
          outlineOffset: '-4px',
          background: '#1a1a08',
          padding: '40px 56px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '20px',
          minWidth: '380px',
        }}
      >
        {/* Title */}
        <div
          style={{
            fontFamily: FONT,
            fontSize: '56px',
            fontWeight: '900',
            color: '#facc15',
            textShadow: '4px 4px #dc2626, 6px 6px #000',
            letterSpacing: '6px',
          }}
        >
          SEJR!
        </div>

        {/* Neon subtitle */}
        <div
          style={{
            color: '#ec4899',
            fontFamily: FONT,
            fontSize: '13px',
            letterSpacing: '1px',
            fontStyle: 'italic',
            textShadow: '0 0 8px #ec4899',
          }}
        >
          "Du reddede Herlevs kebabry!"
        </div>

        {/* Tagline */}
        <div
          style={{
            color: '#22c55e',
            fontFamily: FONT,
            fontSize: '12px',
            letterSpacing: '2px',
          }}
        >
          KEBABRY GENSKABT
        </div>

        {/* Divider */}
        <div style={{ width: '100%', height: '4px', background: '#facc15', border: '2px solid #b45309' }} />

        {/* Stats */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', width: '100%' }}>
          {[
            ['FINAL SCORE', String(score).padStart(5, '0')],
            ['STJERNER', String(collectedCount)],
            ['HIGHSCORE', String(isNewRecord ? score : highscore).padStart(5, '0')],
          ].map(([label, value]) => (
            <div
              key={label}
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                borderBottom: '2px solid #0d1829',
                paddingBottom: '6px',
              }}
            >
              <span style={{ color: '#94a3b8', fontFamily: FONT, fontSize: '13px', letterSpacing: '2px' }}>
                {label}
              </span>
              <span style={{ color: '#facc15', fontFamily: FONT, fontSize: '14px', fontWeight: 'bold' }}>
                {value}
              </span>
            </div>
          ))}
        </div>

        {/* New record banner */}
        {isNewRecord && (
          <div
            style={{
              color: '#ec4899',
              fontFamily: FONT,
              fontSize: '18px',
              fontWeight: 'bold',
              letterSpacing: '4px',
              textShadow: '0 0 12px #ec4899, 2px 2px #000',
            }}
          >
            NY REKORD!
          </div>
        )}

        {/* Buttons */}
        <div style={{ display: 'flex', gap: '16px', marginTop: '8px' }}>
          <button
            style={btnStyle}
            onClick={handleRestart}
            onKeyDown={(e) => handleKeyDown(e, handleRestart)}
            autoFocus
            onMouseEnter={e => (e.currentTarget.style.background = '#b91c1c')}
            onMouseLeave={e => (e.currentTarget.style.background = '#dc2626')}
          >
            SPIL IGEN
          </button>
          <button
            style={btnSecondaryStyle}
            onClick={onMenu}
            onKeyDown={(e) => handleKeyDown(e, onMenu)}
            onMouseEnter={e => (e.currentTarget.style.background = '#0d1829')}
            onMouseLeave={e => (e.currentTarget.style.background = '#1e2d45')}
          >
            MENU
          </button>
        </div>
      </div>
    </div>
  );
}
