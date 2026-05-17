import React, { useEffect, useRef, useState } from 'react';
import { PowerupType } from '../types';
import { MAX_LIVES } from '../constants';

interface HudProps {
  score: number;
  lives: number;
  coins: number;
  reviewsCollected: number;
  powerup: PowerupType;
  powerupTimer: number;
  levelName: string;
  paused: boolean;
  highscore: number;
  comboCount?: number;
}

const POWERUP_LABELS: Record<PowerupType, string> = {
  none: '',
  shield: 'SKJOLD',
  chili: 'CHILI',
  mega: 'MEGA',
  ayran: 'AYRAN',
  star: 'STJERNE',
};

const FONT = "'Courier New', monospace";

const SEP: React.CSSProperties = {
  color: '#334155',
  fontFamily: FONT,
  fontSize: '14px',
  userSelect: 'none',
};

function Lives({ count }: { count: number }) {
  const symbols: string[] = [];
  for (let i = 0; i < MAX_LIVES; i++) {
    symbols.push(i < count ? '♥' : '☆');
  }
  return (
    <span>
      {symbols.map((s, i) => (
        <span key={i} style={{ color: i < count ? '#dc2626' : '#475569' }}>
          {s}
        </span>
      ))}
    </span>
  );
}

// Combo flash: vises i 2 sekunder, blinker
function ComboFlash({ combo }: { combo: number }) {
  const [visible, setVisible] = useState(true);
  const [blink, setBlink] = useState(true);
  const fadeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const blinkInterval = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    setVisible(true);
    setBlink(true);

    if (fadeTimer.current) clearTimeout(fadeTimer.current);
    if (blinkInterval.current) clearInterval(blinkInterval.current);

    blinkInterval.current = setInterval(() => {
      setBlink((b) => !b);
    }, 200);

    fadeTimer.current = setTimeout(() => {
      setVisible(false);
      if (blinkInterval.current) clearInterval(blinkInterval.current);
    }, 2000);

    return () => {
      if (fadeTimer.current) clearTimeout(fadeTimer.current);
      if (blinkInterval.current) clearInterval(blinkInterval.current);
    };
  }, [combo]);

  if (!visible) return null;

  return (
    <div
      style={{
        position: 'absolute',
        top: '48px',
        left: '50%',
        transform: 'translateX(-50%)',
        fontFamily: FONT,
        fontSize: '28px',
        fontWeight: '900',
        color: blink ? '#ec4899' : '#ff85c8',
        textShadow: '0 0 14px #ec4899, 2px 2px #000',
        letterSpacing: '4px',
        pointerEvents: 'none',
        userSelect: 'none',
        whiteSpace: 'nowrap',
        zIndex: 10,
        transition: 'color 0.1s',
      }}
    >
      COMBO x{combo}!
    </div>
  );
}

export default function Hud({
  score,
  lives,
  coins,
  reviewsCollected,
  powerup,
  powerupTimer,
  levelName,
  paused,
  highscore,
  comboCount,
}: HudProps) {
  const powerupSecondsLeft = Math.ceil(powerupTimer / 60);
  const showCombo = typeof comboCount === 'number' && comboCount >= 2;

  // Track previous comboCount to detect new combo events
  const prevCombo = useRef<number>(0);
  const [comboKey, setComboKey] = useState(0);

  useEffect(() => {
    if (comboCount !== undefined && comboCount >= 2 && comboCount !== prevCombo.current) {
      setComboKey((k) => k + 1);
    }
    prevCombo.current = comboCount ?? 0;
  }, [comboCount]);

  return (
    <>
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: '40px',
          background: 'rgba(0,0,0,0.85)',
          display: 'flex',
          alignItems: 'center',
          paddingLeft: '12px',
          paddingRight: '12px',
          gap: '0',
          fontFamily: FONT,
          fontSize: '13px',
          color: '#facc15',
          fontWeight: 'bold',
          letterSpacing: '1px',
          boxSizing: 'border-box',
          borderBottom: '2px solid #0d1829',
          userSelect: 'none',
          flexWrap: 'nowrap',
          overflow: 'hidden',
          whiteSpace: 'nowrap',
        }}
      >
        <span style={{ color: '#facc15' }}>
          SCORE:&nbsp;{String(score).padStart(6, '0')}
        </span>

        <span style={SEP}>&nbsp;&nbsp;|&nbsp;&nbsp;</span>

        <span>
          LIV:&nbsp;<Lives count={lives} />
        </span>

        <span style={SEP}>&nbsp;&nbsp;|&nbsp;&nbsp;</span>

        <span style={{ color: '#facc15' }}>
          MOENT:&nbsp;{coins}
        </span>

        <span style={SEP}>&nbsp;&nbsp;|&nbsp;&nbsp;</span>

        <span style={{ color: '#facc15' }}>
          STJERNER:&nbsp;{reviewsCollected}
        </span>

        {powerup !== 'none' && (
          <>
            <span style={SEP}>&nbsp;&nbsp;|&nbsp;&nbsp;</span>
            <span style={{ color: '#ec4899' }}>
              {POWERUP_LABELS[powerup]}&nbsp;{powerupSecondsLeft}s
            </span>
          </>
        )}

        <span style={SEP}>&nbsp;&nbsp;|&nbsp;&nbsp;</span>

        <span style={{ color: '#94a3b8' }}>
          [{levelName.toUpperCase()}]
        </span>

        <span style={{ marginLeft: 'auto', color: '#facc15' }}>
          HI:&nbsp;{String(highscore).padStart(6, '0')}
        </span>

        {paused && (
          <div
            style={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: 'rgba(0,0,0,0.5)',
              color: '#facc15',
              fontFamily: FONT,
              fontSize: '13px',
              letterSpacing: '4px',
              fontWeight: 'bold',
            }}
          >
            -- PAUSE --
          </div>
        )}
      </div>

      {showCombo && <ComboFlash key={comboKey} combo={comboCount!} />}
    </>
  );
}
