import React from 'react';
import { LevelId } from '../types';

interface LevelCompleteScreenProps {
  score: number;
  reviewsCollected: number;
  timeElapsed: number;
  levelName: string;
  currentLevel: LevelId;
  onNext: () => void;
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

function formatTime(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s.toString().padStart(2, '0')}`;
}

export default function LevelCompleteScreen({
  score,
  reviewsCollected,
  timeElapsed,
  levelName,
  currentLevel,
  onNext,
  onMenu,
}: LevelCompleteScreenProps) {
  function handleKeyDown(e: React.KeyboardEvent, action: () => void) {
    if (e.key === 'Enter' || e.key === ' ') {
      action();
    }
  }

  const hasNextLevel = currentLevel < 3;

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
          background: '#1e2d45',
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
            fontSize: '36px',
            fontWeight: '900',
            color: '#22c55e',
            textShadow: '3px 3px #14532d, 5px 5px #000',
            letterSpacing: '3px',
            textAlign: 'center',
          }}
        >
          BANE GENNEMFOERT!
        </div>

        {/* Level name */}
        <div
          style={{
            color: '#facc15',
            fontFamily: FONT,
            fontSize: '16px',
            letterSpacing: '2px',
            fontWeight: 'bold',
          }}
        >
          {levelName.toUpperCase()}
        </div>

        {/* Divider */}
        <div style={{ width: '100%', height: '4px', background: '#22c55e', border: '2px solid #14532d' }} />

        {/* Stats */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', width: '100%' }}>
          {[
            ['SCORE', String(score).padStart(5, '0')],
            ['STJERNER', String(reviewsCollected)],
            ['TID', formatTime(timeElapsed)],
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
        <div style={{ display: 'flex', gap: '16px', marginTop: '8px' }}>
          {hasNextLevel && (
            <button
              style={btnStyle}
              onClick={onNext}
              onKeyDown={(e) => handleKeyDown(e, onNext)}
              autoFocus
              onMouseEnter={e => (e.currentTarget.style.background = '#b91c1c')}
              onMouseLeave={e => (e.currentTarget.style.background = '#dc2626')}
            >
              NAESTE BANE
            </button>
          )}
          <button
            style={btnSecondaryStyle}
            onClick={onMenu}
            onKeyDown={(e) => handleKeyDown(e, onMenu)}
            autoFocus={!hasNextLevel}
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
