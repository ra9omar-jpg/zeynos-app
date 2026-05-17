import React, { useEffect, useState } from 'react';

interface StoryScreenProps {
  storyText: string;
  levelName: string;
  levelNumber: number;
  onContinue: () => void;
}

const FONT = "'Courier New', monospace";

const SCANLINE_STYLE: React.CSSProperties = {
  position: 'absolute',
  inset: 0,
  pointerEvents: 'none',
  background: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.08) 2px, rgba(0,0,0,0.08) 4px)',
  zIndex: 1,
};

export default function StoryScreen({ storyText, levelName, levelNumber, onContinue }: StoryScreenProps) {
  const [displayedText, setDisplayedText] = useState('');
  const [done, setDone] = useState(false);

  useEffect(() => {
    setDisplayedText('');
    setDone(false);
    let i = 0;
    const interval = setInterval(() => {
      if (i < storyText.length) {
        setDisplayedText(storyText.slice(0, ++i));
      } else {
        setDone(true);
        clearInterval(interval);
      }
    }, 35);
    return () => clearInterval(interval);
  }, [storyText]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Enter' || e.key === ' ') {
        if (done) {
          onContinue();
        } else {
          setDisplayedText(storyText);
          setDone(true);
        }
      }
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [done, storyText, onContinue]);

  const levelLabel = `NIVEAU ${levelNumber}: ${levelName.toUpperCase()}`;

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
      <div style={SCANLINE_STYLE} />

      {/* Box */}
      <div
        style={{
          position: 'relative',
          zIndex: 2,
          width: '680px',
          border: '3px solid #facc15',
          boxShadow: '0 0 0 6px #000, 0 0 24px rgba(250,204,21,0.25)',
          background: '#000',
          padding: '36px 40px 32px',
          display: 'flex',
          flexDirection: 'column',
          gap: '20px',
        }}
      >
        {/* Top border line */}
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '3px', background: '#facc15' }} />

        {/* Level name */}
        <div
          style={{
            fontFamily: FONT,
            fontSize: '18px',
            fontWeight: '900',
            color: '#f97316',
            letterSpacing: '4px',
            textTransform: 'uppercase',
            textShadow: '0 0 10px rgba(249,115,22,0.5)',
            borderBottom: '1px solid #1a1a1a',
            paddingBottom: '14px',
          }}
        >
          {levelLabel}
        </div>

        {/* Story text + cursor */}
        <div
          style={{
            fontFamily: FONT,
            fontSize: '15px',
            color: '#22c55e',
            lineHeight: '1.8',
            letterSpacing: '0.5px',
            minHeight: '120px',
            whiteSpace: 'pre-wrap',
            wordBreak: 'break-word',
          }}
        >
          {displayedText}
          {!done && (
            <span
              style={{
                display: 'inline-block',
                width: '10px',
                color: '#22c55e',
                animation: 'cursorBlink 0.7s steps(1) infinite',
              }}
            >
              {'▌'}
            </span>
          )}
        </div>

        {/* Prompt — only visible when done */}
        <div
          style={{
            fontFamily: FONT,
            fontSize: '13px',
            color: '#facc15',
            letterSpacing: '3px',
            textAlign: 'center',
            borderTop: '1px solid #1a1a1a',
            paddingTop: '16px',
            opacity: done ? 1 : 0,
            animation: done ? 'promptBlink 1.1s steps(1) infinite' : 'none',
            transition: 'opacity 0.2s',
          }}
        >
          [ TRYK ENTER FOR AT STARTE ]
        </div>
      </div>

      <style>{`
        @keyframes cursorBlink {
          0%, 49% { opacity: 1; }
          50%, 100% { opacity: 0; }
        }
        @keyframes promptBlink {
          0%, 49% { opacity: 1; }
          50%, 100% { opacity: 0; }
        }
      `}</style>
    </div>
  );
}
