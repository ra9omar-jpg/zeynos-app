import React, { useEffect } from 'react';

interface PauseScreenProps {
  onResume: () => void;
  missionText?: string;
}

const FONT = "'Courier New', monospace";

const DEFAULT_MISSION = 'Find den\nhemmelige\nopskrift!';

export default function PauseScreen({ onResume, missionText = DEFAULT_MISSION }: PauseScreenProps) {
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Enter' || e.key === ' ' || e.key === 'p' || e.key === 'P') {
        onResume();
      }
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onResume]);

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        background: 'rgba(0,0,0,0.72)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: FONT,
      }}
    >
      {/* Scanline overlay */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
          background: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.06) 2px, rgba(0,0,0,0.06) 4px)',
          zIndex: 1,
        }}
      />

      {/* Panel */}
      <div
        style={{
          position: 'relative',
          zIndex: 2,
          border: '3px solid #facc15',
          boxShadow: '0 0 0 6px #000, 0 0 24px rgba(250,204,21,0.2)',
          background: '#000',
          padding: '32px 40px 28px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '0',
          minWidth: '260px',
        }}
      >
        {/* Corner decorations */}
        <div style={{ position: 'absolute', top: '6px', left: '6px', width: '12px', height: '12px', borderTop: '2px solid #facc15', borderLeft: '2px solid #facc15' }} />
        <div style={{ position: 'absolute', top: '6px', right: '6px', width: '12px', height: '12px', borderTop: '2px solid #facc15', borderRight: '2px solid #facc15' }} />
        <div style={{ position: 'absolute', bottom: '6px', left: '6px', width: '12px', height: '12px', borderBottom: '2px solid #facc15', borderLeft: '2px solid #facc15' }} />
        <div style={{ position: 'absolute', bottom: '6px', right: '6px', width: '12px', height: '12px', borderBottom: '2px solid #facc15', borderRight: '2px solid #facc15' }} />

        {/* Title */}
        <div
          style={{
            fontFamily: FONT,
            fontSize: '38px',
            fontWeight: '900',
            color: '#facc15',
            letterSpacing: '8px',
            textShadow: '0 0 20px rgba(250,204,21,0.4), 3px 3px #dc2626',
            textAlign: 'center',
          }}
        >
          PAUSE
        </div>

        {/* Divider */}
        <div style={{ width: '100%', height: '1px', background: '#1a1a1a', margin: '18px 0' }} />

        {/* Mission box */}
        <div
          style={{
            width: '100%',
            border: '2px solid #1f2937',
            background: '#050810',
            padding: '14px 18px',
            marginBottom: '20px',
          }}
        >
          <div
            style={{
              fontFamily: FONT,
              fontSize: '11px',
              color: '#6b7280',
              letterSpacing: '3px',
              marginBottom: '10px',
              textTransform: 'uppercase',
            }}
          >
            Mission:
          </div>
          <div
            style={{
              fontFamily: FONT,
              fontSize: '13px',
              color: '#22c55e',
              letterSpacing: '1px',
              lineHeight: '1.7',
              whiteSpace: 'pre-line',
            }}
          >
            {missionText}
          </div>
        </div>

        {/* Resume button */}
        <button
          style={{
            background: 'transparent',
            color: '#f97316',
            border: '2px solid #f97316',
            padding: '10px 28px',
            fontFamily: FONT,
            fontSize: '13px',
            fontWeight: 'bold',
            letterSpacing: '3px',
            cursor: 'pointer',
            textTransform: 'uppercase',
            width: '100%',
            transition: 'background 0.08s, color 0.08s, box-shadow 0.08s',
          }}
          onClick={onResume}
          autoFocus
          onMouseEnter={e => {
            e.currentTarget.style.background = '#f97316';
            e.currentTarget.style.color = '#000';
            e.currentTarget.style.boxShadow = '0 0 14px rgba(249,115,22,0.5)';
          }}
          onMouseLeave={e => {
            e.currentTarget.style.background = 'transparent';
            e.currentTarget.style.color = '#f97316';
            e.currentTarget.style.boxShadow = 'none';
          }}
        >
          [P] FORTSAET
        </button>
      </div>
    </div>
  );
}
