import React, { useEffect } from 'react';

interface StartScreenProps {
  onStart: () => void;
  highscore: number;
}

const FONT = "'Courier New', monospace";

export default function StartScreen({ onStart, highscore }: StartScreenProps) {
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Enter' || e.key === ' ') onStart();
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onStart]);

  const hiScoreStr = String(highscore).padStart(7, '0');

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        background: '#050810',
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
          background: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.07) 2px, rgba(0,0,0,0.07) 4px)',
          zIndex: 1,
        }}
      />

      {/* Arcade cabinet frame */}
      <div
        style={{
          position: 'relative',
          zIndex: 2,
          width: '680px',
          border: '4px solid #facc15',
          boxShadow: '0 0 0 8px #000, 0 0 0 12px #facc15, 0 0 40px rgba(250,204,21,0.2)',
          background: '#000',
          padding: '36px 40px 28px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '0',
        }}
      >
        {/* Corner decorations */}
        <div style={{ position: 'absolute', top: '8px', left: '8px', width: '16px', height: '16px', borderTop: '3px solid #facc15', borderLeft: '3px solid #facc15' }} />
        <div style={{ position: 'absolute', top: '8px', right: '8px', width: '16px', height: '16px', borderTop: '3px solid #facc15', borderRight: '3px solid #facc15' }} />
        <div style={{ position: 'absolute', bottom: '8px', left: '8px', width: '16px', height: '16px', borderBottom: '3px solid #facc15', borderLeft: '3px solid #facc15' }} />
        <div style={{ position: 'absolute', bottom: '8px', right: '8px', width: '16px', height: '16px', borderBottom: '3px solid #facc15', borderRight: '3px solid #facc15' }} />

        {/* Scanline header stripe */}
        <div
          style={{
            width: '100%',
            textAlign: 'center',
            fontFamily: FONT,
            fontSize: '10px',
            color: '#333',
            letterSpacing: '3px',
            marginBottom: '20px',
          }}
        >
          {'░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░'}
        </div>

        {/* Title */}
        <div
          style={{
            fontFamily: FONT,
            fontSize: '52px',
            fontWeight: '900',
            color: '#facc15',
            letterSpacing: '6px',
            textAlign: 'center',
            lineHeight: 1,
            textShadow: '4px 4px #dc2626, 0 0 30px rgba(250,204,21,0.4)',
          }}
        >
          KEBAB KONGEN
        </div>

        {/* Underline */}
        <div
          style={{
            fontFamily: FONT,
            fontSize: '13px',
            color: '#facc15',
            letterSpacing: '6px',
            textAlign: 'center',
            marginTop: '4px',
          }}
        >
          {'══════════════════'}
        </div>

        {/* Subtitle */}
        <div
          style={{
            fontFamily: FONT,
            fontSize: '17px',
            fontWeight: '700',
            color: '#f97316',
            letterSpacing: '8px',
            textAlign: 'center',
            marginTop: '6px',
            textShadow: '0 0 14px rgba(249,115,22,0.5)',
          }}
        >
          H E R L E V   N I G H T S
        </div>

        {/* Tagline */}
        <div
          style={{
            fontFamily: FONT,
            fontSize: '12px',
            color: '#6b7280',
            letterSpacing: '2px',
            fontStyle: 'italic',
            textAlign: 'center',
            marginTop: '14px',
          }}
        >
          "Red Herlevs kebabkultur"
        </div>

        {/* Divider */}
        <div style={{ width: '100%', height: '1px', background: '#1a1a1a', margin: '18px 0' }} />

        {/* Hi-score box */}
        <div
          style={{
            width: '100%',
            border: '2px solid #1f2937',
            background: '#050810',
            padding: '10px 20px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <span style={{ fontFamily: FONT, fontSize: '13px', color: '#6b7280', letterSpacing: '3px' }}>HI-SCORE</span>
          <span
            style={{
              fontFamily: FONT,
              fontSize: '22px',
              fontWeight: '900',
              color: '#facc15',
              letterSpacing: '4px',
              textShadow: '0 0 10px rgba(250,204,21,0.4)',
            }}
          >
            {hiScoreStr}
          </span>
        </div>

        {/* Divider */}
        <div style={{ width: '100%', height: '1px', background: '#1a1a1a', margin: '20px 0' }} />

        {/* Blink prompt */}
        <div
          style={{
            fontFamily: FONT,
            fontSize: '15px',
            fontWeight: '700',
            color: '#f97316',
            letterSpacing: '3px',
            textAlign: 'center',
            animation: 'startBlink 1.1s steps(1) infinite',
          }}
        >
          {'▶ TRYK ENTER FOR AT STARTE ◀'}
        </div>

        {/* Divider */}
        <div style={{ width: '100%', height: '1px', background: '#1a1a1a', margin: '20px 0' }} />

        {/* Controls */}
        <div
          style={{
            width: '100%',
            fontFamily: FONT,
            fontSize: '12px',
            color: '#6b7280',
            letterSpacing: '2px',
            textAlign: 'center',
            lineHeight: '1.9',
          }}
        >
          <div style={{ color: '#475569', marginBottom: '6px', letterSpacing: '3px' }}>CONTROLS:</div>
          <div>
            <span style={{ color: '#facc15' }}>A/D</span>
            {' = BEVAEG    '}
            <span style={{ color: '#facc15' }}>W/SPACE</span>
            {' = HOP    '}
            <span style={{ color: '#facc15' }}>P</span>
            {' = PAUSE'}
          </div>
        </div>

        {/* Divider */}
        <div style={{ width: '100%', height: '1px', background: '#1a1a1a', margin: '18px 0 14px' }} />

        {/* Footer */}
        <div
          style={{
            fontFamily: FONT,
            fontSize: '11px',
            color: '#374151',
            letterSpacing: '2px',
            textAlign: 'center',
          }}
        >
          (C) 2026 HERLEV KEBAB PRODUCTIONS
        </div>
      </div>

      <style>{`
        @keyframes startBlink {
          0%, 49% { opacity: 1; }
          50%, 100% { opacity: 0; }
        }
      `}</style>
    </div>
  );
}
