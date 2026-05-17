import React from 'react';

interface GameOverScreenProps {
  score: number;
  highscore: number;
  onRestart?: () => void;
  onRetry?: () => void;
  onMenu: () => void;
  onHighscore?: () => void;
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

const btnHighscoreStyle: React.CSSProperties = {
  ...btnStyle,
  background: '#0a0a1a',
  border: '4px solid #ec4899',
  color: '#ec4899',
};

export default function GameOverScreen({
  score,
  highscore,
  onRestart,
  onRetry,
  onMenu,
  onHighscore,
}: GameOverScreenProps) {
  const handleRestart = onRetry ?? onRestart ?? (() => {});

  function handleKeyDown(e: React.KeyboardEvent, action: () => void) {
    if (e.key === 'Enter' || e.key === ' ') {
      action();
    }
  }

  const isNewHighscore = score > highscore;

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
          outline: '4px solid #dc2626',
          outlineOffset: '-4px',
          background: '#1e1020',
          padding: '40px 56px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '20px',
          minWidth: '360px',
        }}
      >
        {/* Title */}
        <div
          style={{
            fontFamily: FONT,
            fontSize: '48px',
            fontWeight: '900',
            color: '#dc2626',
            textShadow: '4px 4px #7f1d1d, 6px 6px #000',
            letterSpacing: '4px',
          }}
        >
          GAME OVER
        </div>

        {/* Subtitle */}
        <div
          style={{
            color: '#f97316',
            fontFamily: FONT,
            fontSize: '13px',
            letterSpacing: '1px',
            fontStyle: 'italic',
          }}
        >
          "Du blev spist af markedet"
        </div>

        {/* Ny rekord banner */}
        {isNewHighscore && (
          <div
            style={{
              color: '#ec4899',
              fontFamily: FONT,
              fontSize: '15px',
              fontWeight: 'bold',
              letterSpacing: '3px',
              textShadow: '0 0 10px #ec4899',
            }}
          >
            NY REKORD!
          </div>
        )}

        {/* Divider */}
        <div style={{ width: '100%', height: '4px', background: '#dc2626', border: '2px solid #7f1d1d' }} />

        {/* Stats */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', width: '100%' }}>
          {[
            ['SCORE', String(score).padStart(6, '0')],
            ['HIGHSCORE', String(isNewHighscore ? score : highscore).padStart(6, '0')],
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

        {/* Buttons */}
        <div style={{ display: 'flex', gap: '12px', marginTop: '8px', flexWrap: 'wrap', justifyContent: 'center' }}>
          <button
            style={btnStyle}
            onClick={handleRestart}
            onKeyDown={(e) => handleKeyDown(e, handleRestart)}
            autoFocus
            onMouseEnter={(e) => (e.currentTarget.style.background = '#b91c1c')}
            onMouseLeave={(e) => (e.currentTarget.style.background = '#dc2626')}
          >
            PROEV IGEN
          </button>

          {onHighscore && (
            <button
              style={btnHighscoreStyle}
              onClick={onHighscore}
              onKeyDown={(e) => handleKeyDown(e, onHighscore)}
              onMouseEnter={(e) => (e.currentTarget.style.background = '#1a0020')}
              onMouseLeave={(e) => (e.currentTarget.style.background = '#0a0a1a')}
            >
              SE HIGHSCORES
            </button>
          )}

          <button
            style={btnSecondaryStyle}
            onClick={onMenu}
            onKeyDown={(e) => handleKeyDown(e, onMenu)}
            onMouseEnter={(e) => (e.currentTarget.style.background = '#0d1829')}
            onMouseLeave={(e) => (e.currentTarget.style.background = '#1e2d45')}
          >
            MENU
          </button>
        </div>
      </div>
    </div>
  );
}
