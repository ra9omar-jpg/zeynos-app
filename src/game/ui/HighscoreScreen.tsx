import React, { useState, useEffect, useCallback } from 'react';

export interface HighscoreEntry {
  initials: string;
  score: number;
  date: string;
}

interface HighscoreScreenProps {
  currentScore: number;
  isNewHighscore: boolean;
  onDone: (initials: string) => void;
}

const FONT = "'Courier New', monospace";
const LS_KEY = 'kebab-kongen-scores';
const MAX_ENTRIES = 10;
const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';

export function loadScores(): HighscoreEntry[] {
  try {
    return JSON.parse(localStorage.getItem(LS_KEY) || '[]');
  } catch {
    return [];
  }
}

export function saveScore(entry: HighscoreEntry): void {
  const scores = loadScores();
  scores.push(entry);
  scores.sort((a, b) => b.score - a.score);
  localStorage.setItem(LS_KEY, JSON.stringify(scores.slice(0, MAX_ENTRIES)));
}

function rankOf(score: number, scores: HighscoreEntry[]): number {
  // After save, find position (1-indexed)
  const sorted = [...scores].sort((a, b) => b.score - a.score);
  const idx = sorted.findIndex((e) => e.score === score);
  return idx === -1 ? sorted.length + 1 : idx + 1;
}

const outerStyle: React.CSSProperties = {
  position: 'absolute',
  inset: 0,
  background: 'rgba(0,0,0,0.92)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  fontFamily: FONT,
};

const panelStyle: React.CSSProperties = {
  border: '4px solid #0d1829',
  outline: '4px solid #facc15',
  outlineOffset: '-4px',
  background: '#0a0a1a',
  padding: '32px 48px',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: '16px',
  minWidth: '420px',
  maxWidth: '520px',
};

const titleStyle: React.CSSProperties = {
  fontFamily: FONT,
  fontSize: '28px',
  fontWeight: '900',
  color: '#facc15',
  letterSpacing: '6px',
  textShadow: '3px 3px #b45309, 0 0 16px #facc15aa',
};

const subtitleStyle: React.CSSProperties = {
  fontFamily: FONT,
  fontSize: '11px',
  color: '#94a3b8',
  letterSpacing: '2px',
  textTransform: 'uppercase',
};

const dividerStyle: React.CSSProperties = {
  width: '100%',
  height: '2px',
  background: '#facc15',
  border: 'none',
  opacity: 0.4,
};

const btnStyle: React.CSSProperties = {
  background: '#facc15',
  color: '#0a0a1a',
  border: '4px solid #b45309',
  padding: '10px 28px',
  fontFamily: FONT,
  fontSize: '14px',
  fontWeight: 'bold',
  letterSpacing: '2px',
  cursor: 'pointer',
  textTransform: 'uppercase',
  marginTop: '8px',
};

export default function HighscoreScreen({
  currentScore,
  isNewHighscore,
  onDone,
}: HighscoreScreenProps) {
  // Initialer state: array af 3 char-indices (0=A, 25=Z)
  const [charIndices, setCharIndices] = useState<[number, number, number]>([0, 0, 0]);
  const [activeSlot, setActiveSlot] = useState(0);
  const [saved, setSaved] = useState(false);
  const [scores, setScores] = useState<HighscoreEntry[]>(() => loadScores());
  const [newRank, setNewRank] = useState<number | null>(null);

  const initials = charIndices.map((i) => ALPHABET[i]).join('');

  const handleSave = useCallback(() => {
    if (saved) return;
    const entry: HighscoreEntry = {
      initials,
      score: currentScore,
      date: new Date().toISOString().slice(0, 10),
    };
    saveScore(entry);
    const updated = loadScores();
    setScores(updated);
    setNewRank(rankOf(currentScore, updated));
    setSaved(true);
  }, [saved, initials, currentScore]);

  useEffect(() => {
    if (!isNewHighscore) return;

    function onKey(e: KeyboardEvent) {
      if (saved) return;

      if (e.key === 'a' || e.key === 'A' || e.key === 'ArrowLeft') {
        setActiveSlot((s) => Math.max(0, s - 1));
        return;
      }
      if (e.key === 'd' || e.key === 'D' || e.key === 'ArrowRight') {
        setActiveSlot((s) => Math.min(2, s + 1));
        return;
      }
      if (e.key === 'w' || e.key === 'W' || e.key === 'ArrowUp') {
        setCharIndices((prev) => {
          const next = [...prev] as [number, number, number];
          next[activeSlot] = (next[activeSlot] + 1) % 26;
          return next;
        });
        return;
      }
      if (e.key === 's' || e.key === 'S' || e.key === 'ArrowDown') {
        setCharIndices((prev) => {
          const next = [...prev] as [number, number, number];
          next[activeSlot] = (next[activeSlot] - 1 + 26) % 26;
          return next;
        });
        return;
      }
      if (e.key === 'Enter') {
        handleSave();
      }
    }

    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isNewHighscore, saved, activeSlot, handleSave]);

  const displayScores = saved ? scores : loadScores();

  return (
    <div style={outerStyle}>
      <div style={panelStyle}>
        <div style={titleStyle}>HALL OF FAME</div>
        <div style={subtitleStyle}>Kebab Kongen: Herlev Nights</div>

        <hr style={dividerStyle} />

        {/* Scoreboard */}
        <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '4px' }}>
          {displayScores.length === 0 && (
            <div style={{ color: '#475569', fontFamily: FONT, fontSize: '12px', textAlign: 'center', padding: '8px 0' }}>
              -- ingen scores endnu --
            </div>
          )}
          {displayScores.map((entry, i) => {
            const isNew = saved && newRank !== null && i === newRank - 1 && entry.initials === initials && entry.score === currentScore;
            return (
              <div
                key={i}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  fontFamily: FONT,
                  fontSize: '14px',
                  fontWeight: 'bold',
                  padding: '3px 0',
                  borderBottom: '1px solid #0d1829',
                  background: isNew ? 'rgba(250,204,21,0.08)' : 'transparent',
                }}
              >
                <span style={{ color: '#475569', width: '20px', textAlign: 'right' }}>
                  {i + 1}.
                </span>
                <span
                  style={{
                    color: isNew ? '#ec4899' : '#facc15',
                    width: '36px',
                    textShadow: isNew ? '0 0 8px #ec4899' : undefined,
                  }}
                >
                  {entry.initials}
                </span>
                <span style={{ color: isNew ? '#ec4899' : '#94a3b8', marginLeft: 'auto', letterSpacing: '2px' }}>
                  {String(entry.score).padStart(6, '0')}
                </span>
                <span style={{ color: '#334155', fontSize: '11px', width: '72px', textAlign: 'right' }}>
                  {entry.date}
                </span>
              </div>
            );
          })}
        </div>

        <hr style={dividerStyle} />

        {/* Ny rekord + initialer entry */}
        {isNewHighscore && !saved && (
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '14px',
              width: '100%',
            }}
          >
            <div
              style={{
                color: '#ec4899',
                fontFamily: FONT,
                fontSize: '16px',
                fontWeight: 'bold',
                letterSpacing: '3px',
                textShadow: '0 0 10px #ec4899',
              }}
            >
              NY REKORD! INDTAST INITIALER:
            </div>

            <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
              {([0, 1, 2] as const).map((slot) => (
                <div
                  key={slot}
                  style={{
                    width: '44px',
                    height: '52px',
                    border: activeSlot === slot ? '3px solid #ec4899' : '3px solid #334155',
                    background: activeSlot === slot ? 'rgba(236,72,153,0.12)' : '#0d1829',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontFamily: FONT,
                    fontSize: '28px',
                    fontWeight: '900',
                    color: activeSlot === slot ? '#ec4899' : '#facc15',
                    textShadow: activeSlot === slot ? '0 0 10px #ec4899' : undefined,
                    cursor: 'pointer',
                    transition: 'border-color 0.1s, color 0.1s',
                  }}
                  onClick={() => setActiveSlot(slot)}
                >
                  {ALPHABET[charIndices[slot]]}
                </div>
              ))}
            </div>

            <div style={{ color: '#475569', fontFamily: FONT, fontSize: '11px', letterSpacing: '1px', textAlign: 'center' }}>
              A/D = skift bogstav &nbsp;|&nbsp; W/S = aendre bogstav &nbsp;|&nbsp; ENTER = gem
            </div>

            <button
              style={btnStyle}
              onClick={handleSave}
              onMouseEnter={(e) => (e.currentTarget.style.background = '#fde68a')}
              onMouseLeave={(e) => (e.currentTarget.style.background = '#facc15')}
              autoFocus
            >
              GEM &amp; FORTSAET
            </button>
          </div>
        )}

        {/* Gemt bekraeftelse */}
        {isNewHighscore && saved && (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px' }}>
            <div
              style={{
                color: '#22c55e',
                fontFamily: FONT,
                fontSize: '14px',
                fontWeight: 'bold',
                letterSpacing: '2px',
                textShadow: '0 0 8px #22c55e',
              }}
            >
              GEMT! #{newRank} PA LISTEN
            </div>
            <button
              style={btnStyle}
              onClick={() => onDone(initials)}
              onMouseEnter={(e) => (e.currentTarget.style.background = '#fde68a')}
              onMouseLeave={(e) => (e.currentTarget.style.background = '#facc15')}
              autoFocus
            >
              FORTSAET
            </button>
          </div>
        )}

        {/* Ingen rekord — bare vis listen */}
        {!isNewHighscore && (
          <button
            style={btnStyle}
            onClick={() => onDone('')}
            onMouseEnter={(e) => (e.currentTarget.style.background = '#fde68a')}
            onMouseLeave={(e) => (e.currentTarget.style.background = '#facc15')}
            autoFocus
          >
            LUK
          </button>
        )}
      </div>
    </div>
  );
}
