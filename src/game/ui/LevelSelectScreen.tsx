import React, { useState } from 'react';
import { LevelId } from '../types';

interface LevelSelectScreenProps {
  onSelect?: (level: LevelId) => void;
  onSelectLevel?: (level: LevelId) => void;
  onBack: () => void;
}

interface LevelEntry {
  id: LevelId;
  name: string;
  desc: string;
}

const LEVELS: LevelEntry[] = [
  {
    id: 1,
    name: 'HERLEV HOVEDGADE',
    desc: 'Kolde pommes og sure kunder',
  },
  {
    id: 2,
    name: 'KEBABKOKKENET',
    desc: 'Pas paa chili-daemonerne',
  },
  {
    id: 3,
    name: 'NATMADSGADEN',
    desc: 'Den onde konkurrent venter',
  },
];

const FONT = "'Courier New', monospace";

export default function LevelSelectScreen({ onSelect, onSelectLevel, onBack }: LevelSelectScreenProps) {
  const handleSelect = onSelectLevel ?? onSelect ?? (() => {});
  const [hoveredId, setHoveredId] = useState<LevelId | null>(null);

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
        background: '#101827',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: FONT,
        gap: '32px',
        border: '8px solid #0d1829',
        boxSizing: 'border-box',
      }}
    >
      {/* Title */}
      <div
        style={{
          fontFamily: FONT,
          fontSize: '36px',
          fontWeight: '900',
          color: '#facc15',
          textShadow: '3px 3px #dc2626, 5px 5px #000',
          letterSpacing: '4px',
        }}
      >
        VAELG BANE
      </div>

      {/* Level cards */}
      <div style={{ display: 'flex', gap: '20px' }}>
        {LEVELS.map((level) => {
          const isHovered = hoveredId === level.id;
          return (
            <div
              key={level.id}
              style={{
                border: '4px solid #0d1829',
                outline: isHovered ? '4px solid #facc15' : '4px solid #334155',
                outlineOffset: '-4px',
                background: isHovered ? '#253650' : '#1e2d45',
                padding: '24px 20px',
                width: '200px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '12px',
                cursor: 'pointer',
                transition: 'outline 0.05s, background 0.05s',
              }}
              onClick={() => handleSelect(level.id)}
              onMouseEnter={() => setHoveredId(level.id)}
              onMouseLeave={() => setHoveredId(null)}
              onKeyDown={(e) => handleKeyDown(e, () => handleSelect(level.id))}
              tabIndex={0}
              role="button"
            >
              {/* Number badge */}
              <div
                style={{
                  background: '#dc2626',
                  border: '3px solid #7f1d1d',
                  color: '#facc15',
                  fontFamily: FONT,
                  fontSize: '18px',
                  fontWeight: 'bold',
                  width: '40px',
                  height: '40px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                {level.id}
              </div>

              {/* Name */}
              <div
                style={{
                  color: '#facc15',
                  fontFamily: FONT,
                  fontSize: '13px',
                  fontWeight: 'bold',
                  letterSpacing: '1px',
                  textAlign: 'center',
                  lineHeight: 1.3,
                }}
              >
                {level.name}
              </div>

              {/* Description */}
              <div
                style={{
                  color: '#94a3b8',
                  fontFamily: FONT,
                  fontSize: '11px',
                  textAlign: 'center',
                  lineHeight: 1.4,
                }}
              >
                {level.desc}
              </div>

              {/* Select button */}
              <button
                style={{
                  background: '#dc2626',
                  color: '#facc15',
                  border: '4px solid #7f1d1d',
                  padding: '6px 16px',
                  fontFamily: FONT,
                  fontSize: '12px',
                  fontWeight: 'bold',
                  letterSpacing: '2px',
                  cursor: 'pointer',
                  textTransform: 'uppercase',
                  marginTop: '4px',
                }}
                onClick={(e) => {
                  e.stopPropagation();
                  handleSelect(level.id);
                }}
                onMouseEnter={e => (e.currentTarget.style.background = '#b91c1c')}
                onMouseLeave={e => (e.currentTarget.style.background = '#dc2626')}
              >
                VAELG
              </button>
            </div>
          );
        })}
      </div>

      {/* Back button */}
      <button
        style={{
          background: '#1e2d45',
          color: '#facc15',
          border: '4px solid #facc15',
          padding: '10px 24px',
          fontFamily: FONT,
          fontSize: '14px',
          fontWeight: 'bold',
          letterSpacing: '2px',
          cursor: 'pointer',
          textTransform: 'uppercase',
        }}
        onClick={onBack}
        onKeyDown={(e) => handleKeyDown(e, onBack)}
        onMouseEnter={e => (e.currentTarget.style.background = '#0d1829')}
        onMouseLeave={e => (e.currentTarget.style.background = '#1e2d45')}
      >
        TILBAGE
      </button>
    </div>
  );
}
