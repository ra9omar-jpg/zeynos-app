# Zeynos Game v2 — Design Spec

## Overview

Replace the broken TypeScript game with a clean portrait-mode platformer embedded inside zeynos-app. Use mario-repo physics as the engine base and the Ny spil PNG assets for all graphics. Winning awards a loyalty stamp in the app.

## Canvas & Layout

- **Canvas:** 390 × 550 px portrait (fits iPhone 14 in-app, below TopBar, above bottom nav)
- **Touch controls:** overlaid HTML buttons at bottom of canvas (not inside canvas)
- **Scrolling:** horizontal level scroll within fixed portrait canvas width

## Architecture

```
src/game-v2/
  index.tsx       -- React component: mounts canvas, touch buttons, stamp callback
  engine.ts       -- game loop + physics (gravity, velocity, platform collision)
  player.ts       -- player state, movement, powerup states
  enemies.ts      -- 4 enemy types (onion, fries, sauce carrier, scooter)
  levels.ts       -- 3 levels (platform layouts, enemy spawns, background)
  sprites.ts      -- preload Ny spil PNGs, drawImage helpers
  input.ts        -- keyboard + touch unified input

public/game/
  hero/           -- 15 PNG frames from Ny spil
  enemies/        -- 12 PNG frames (idle + run/jump per enemy)
  powerups/       -- 4 PNG powerup items
  baggrunde/      -- level 1, 2, 4 background PNGs
```

## Physics (mario-derived)

- Gravity: 0.5 per frame
- Jump: -12 vy on ground (or coyote window 6 frames)
- Move: 3.5 px/frame, friction 0.8 on ground
- Max fall: 14
- Platform collision: AABB top-only for one-way platforms, full AABB for solid

## Player

States: idle / run / jump — maps directly to Ny spil PNG frames (001-003 default, 007-009 chili, etc.)
Powerups: kebab-master (shoot), chili (speed x1.6), garlic (invincible 5s), mega-durum (2x size)
Lives: 3. Hurt = 1 frame invincibility window (90 frames). Death → game over.

## Enemies

| Type | PNG | Behavior |
|------|-----|----------|
| Onion | 023/036 | patrol left-right |
| Angry Fries | 027/040 | patrol, faster |
| Sauce Carrier | 024/037 | patrol + throw sauce projectile |
| Angry Scooter | 028/041 | fast patrol |

Stomp = kill enemy (bounce player up). Walk into = lose 1 life.

## Levels

3 levels. Each: scrolling background PNG, platform layout, enemy spawns, goal flag at right edge.

- Level 1: Herlev street, 5 enemies, 2 platforms
- Level 2: Night city, 7 enemies, 3 platforms + gap
- Level 3: Final Zeynos kitchen, 9 enemies including scooters

## Rewards

- Victory → `window.__onZeynosGameWin()` callback → React catches → `useStore().addStamp(1)` → toast "Du fik et gratis stempel!"
- Score shown on game-over/victory screen before returning to app

## Touch Controls

3 HTML button elements absolutely positioned over canvas bottom:
- Left arrow [←] — sets input.left
- Right arrow [→] — sets input.right  
- Jump [↑] — sets input.jump (touchstart only fires jumpJustPressed once)

## Integration

`GamePage.tsx` renders `<GameV2 onWin={handleWin} onMenu={() => setPage('home')} />`.
No iframe. Direct canvas in React DOM.

## Deletion

After new game confirmed working: delete `/Users/Sara/zeynos-app/src/game/` entirely.

## Out of Scope

- Boss fight (v3)
- Multiplayer
- Sound effects (silent for now, add in v3)
- Leaderboard
