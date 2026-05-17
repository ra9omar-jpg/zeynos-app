# Zeynos Game v2 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace broken TypeScript game with a clean portrait-mode platformer (390×540 canvas) using Ny spil PNG assets, embedded in zeynos-app, awarding a loyalty stamp on victory.

**Architecture:** Pure canvas game loop in TypeScript under `src/game-v2/`. Physics and game state are pure functions (testable). React component in `index.tsx` mounts the canvas and on-screen touch buttons, and calls `addStamp()` on victory. Old `src/game/` deleted after new game works.

**Tech Stack:** TypeScript 5.5, React 18, Canvas 2D API, Vite 5, Vitest (unit tests for pure logic only)

---

## File Map

| File | Responsibility |
|------|---------------|
| `src/game-v2/types.ts` | All shared TypeScript interfaces and type aliases |
| `src/game-v2/input.ts` | Keyboard + touch unified input state |
| `src/game-v2/physics.ts` | Pure AABB collision functions (no side effects) |
| `src/game-v2/sprites.ts` | PNG preloader + `drawImage` helpers |
| `src/game-v2/levels.ts` | Level data: platforms, enemy spawns, powerup spawns |
| `src/game-v2/player.ts` | `updatePlayer()` — movement, powerups, hurt logic |
| `src/game-v2/enemies.ts` | `updateEnemies()` — patrol AI, stomp detection |
| `src/game-v2/engine.ts` | Game loop + full `updateGame()` + `renderFrame()` |
| `src/game-v2/index.tsx` | React component: canvas + touch buttons + stamp callback |
| `src/pages/GamePage.tsx` | Updated to mount GameV2 instead of old GameCanvas |
| `src/tests/game-v2/` | Unit tests for input, physics, levels |

---

### Task 1: Setup Vitest + copy PNG assets

**Files:**
- Modify: `package.json`
- Modify: `vite.config.ts`
- Create: `src/tests/game-v2/` directory
- Create: `public/game/hero/` `public/game/enemies/` `public/game/powerups/` `public/game/bg/`

- [ ] **Step 1: Install Vitest**

```bash
cd /Users/Sara/zeynos-app
npm install -D vitest @vitest/ui jsdom @vitest/coverage-v8
```

Expected: `added N packages`

- [ ] **Step 2: Add test script and vitest config to package.json**

In `package.json` scripts section, add:
```json
"test": "vitest run",
"test:watch": "vitest"
```

- [ ] **Step 3: Create vite.config.ts with test config**

Read the existing vite.config.ts first, then add the test block. If vite.config.ts looks like:
```ts
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
})
```

Change it to:
```ts
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    globals: true,
  },
})
```

- [ ] **Step 4: Create public/game directories**

```bash
mkdir -p /Users/Sara/zeynos-app/public/game/hero
mkdir -p /Users/Sara/zeynos-app/public/game/enemies
mkdir -p /Users/Sara/zeynos-app/public/game/powerups
mkdir -p /Users/Sara/zeynos-app/public/game/bg
```

- [ ] **Step 5: Copy hero PNGs (short names)**

```bash
ASSETS="/Users/Sara/Desktop/ranis fil/Zeynos/Ny spil/all_chat_generated_assets_named_v2"
DEST="/Users/Sara/zeynos-app/public/game"

# Hero frames
cp "$ASSETS/hero/001_hero_default_idle.png"                    "$DEST/hero/idle.png"
cp "$ASSETS/hero/002_hero_default_run.png"                     "$DEST/hero/run.png"
cp "$ASSETS/hero/003_hero_default_jump.png"                    "$DEST/hero/jump.png"
cp "$ASSETS/hero/007_hero_chili_powerup_idle.png"              "$DEST/hero/chili_idle.png"
cp "$ASSETS/hero/008_hero_chili_powerup_run.png"               "$DEST/hero/chili_run.png"
cp "$ASSETS/hero/009_hero_chili_powerup_jump.png"              "$DEST/hero/chili_jump.png"
cp "$ASSETS/hero/013_hero_garlic_shield_idle_v2_transparent.png" "$DEST/hero/garlic_idle.png"
cp "$ASSETS/hero/014_hero_garlic_shield_run_v2_transparent.png"  "$DEST/hero/garlic_run.png"
cp "$ASSETS/hero/015_hero_garlic_shield_jump_v2_transparent.png" "$DEST/hero/garlic_jump.png"
cp "$ASSETS/hero/016_hero_mega_durum_idle.png"                 "$DEST/hero/mega_idle.png"
cp "$ASSETS/hero/017_hero_mega_durum_run.png"                  "$DEST/hero/mega_run.png"
cp "$ASSETS/hero/018_hero_mega_durum_jump.png"                 "$DEST/hero/mega_jump.png"
```

- [ ] **Step 6: Copy enemy PNGs**

```bash
ASSETS="/Users/Sara/Desktop/ranis fil/Zeynos/Ny spil/all_chat_generated_assets_named_v2"
DEST="/Users/Sara/zeynos-app/public/game"

cp "$ASSETS/enemies/023_enemy_onion_run_and_jump.png"            "$DEST/enemies/onion_run.png"
cp "$ASSETS/enemies/036_enemy_onion_idle.png"                    "$DEST/enemies/onion_idle.png"
cp "$ASSETS/enemies/027_enemy_angry_fries_run_and_jump.png"      "$DEST/enemies/fries_run.png"
cp "$ASSETS/enemies/040_enemy_angry_fries_idle.png"              "$DEST/enemies/fries_idle.png"
cp "$ASSETS/enemies/024_enemy_hooded_sauce_carrier_run_and_jump.png" "$DEST/enemies/sauce_run.png"
cp "$ASSETS/enemies/037_enemy_hooded_sauce_carrier_idle.png"     "$DEST/enemies/sauce_idle.png"
cp "$ASSETS/enemies/028_enemy_angry_scooter_run_and_jump.png"    "$DEST/enemies/scooter_run.png"
cp "$ASSETS/enemies/041_enemy_angry_scooter_idle.png"            "$DEST/enemies/scooter_idle.png"
```

- [ ] **Step 7: Copy powerup PNGs**

```bash
ASSETS="/Users/Sara/Desktop/ranis fil/Zeynos/Ny spil/all_chat_generated_assets_named_v2"
DEST="/Users/Sara/zeynos-app/public/game"

cp "$ASSETS/powerups/019_powerup_kebab_master_item.png" "$DEST/powerups/kebab.png"
cp "$ASSETS/powerups/020_powerup_chili_flower.png"      "$DEST/powerups/chili.png"
cp "$ASSETS/powerups/021_powerup_garlic_orb.png"        "$DEST/powerups/garlic.png"
cp "$ASSETS/powerups/022_powerup_mega_durum_star.png"   "$DEST/powerups/mega.png"
```

- [ ] **Step 8: Copy background PNGs**

```bash
ASSETS="/Users/Sara/Desktop/ranis fil/Zeynos/Ny spil/all_chat_generated_assets_named_v2/baggrunde"
DEST="/Users/Sara/zeynos-app/public/game/bg"

# Use the "wide" variant for level 1 (better scrolling)
cp "$ASSETS/a_wide_16_bit_pixel_art_game_background_for_kebab_kongen._level_1_herlev/screen.png" "$DEST/bg1.png"
cp "$ASSETS/a_clean_16_bit_pixel_art_2d_platformer_level_for_kebab_kongen._level_2_the/screen.png" "$DEST/bg2.png"
cp "$ASSETS/a_clean_16_bit_pixel_art_2d_platformer_level_for_kebab_kongen._level_5_midnight/screen.png" "$DEST/bg3.png"
```

- [ ] **Step 9: Verify all files copied**

```bash
ls /Users/Sara/zeynos-app/public/game/hero/ && echo "---" && ls /Users/Sara/zeynos-app/public/game/enemies/ && echo "---" && ls /Users/Sara/zeynos-app/public/game/powerups/ && echo "---" && ls /Users/Sara/zeynos-app/public/game/bg/
```

Expected: All files listed, no errors.

- [ ] **Step 10: Create tests directory**

```bash
mkdir -p /Users/Sara/zeynos-app/src/tests/game-v2
```

- [ ] **Step 11: Commit**

```bash
cd /Users/Sara/zeynos-app
git add public/game/ package.json vite.config.ts src/tests/
git commit -m "chore: add Vitest and copy Ny spil PNG assets to public/game"
```

---

### Task 2: Create src/game-v2/types.ts

**Files:**
- Create: `src/game-v2/types.ts`

- [ ] **Step 1: Create the types file**

Create `src/game-v2/types.ts`:

```typescript
export type PowerupType = 'chili' | 'garlic' | 'mega'
export type EnemyType = 'onion' | 'fries' | 'sauce' | 'scooter'
export type AnimState = 'idle' | 'run' | 'jump'
export type GameStatus = 'playing' | 'gameOver' | 'levelComplete' | 'victory'

export interface Platform {
  x: number
  y: number
  w: number
  h: number
}

export interface PowerupItem {
  x: number
  y: number
  w: number
  h: number
  type: PowerupType
  collected: boolean
}

export interface Enemy {
  x: number
  y: number
  w: number
  h: number
  vx: number
  vy: number
  onGround: boolean
  alive: boolean
  type: EnemyType
  animState: AnimState
  dir: 1 | -1
  patrolLeft: number
  patrolRight: number
}

export interface Player {
  x: number
  y: number
  w: number
  h: number
  vx: number
  vy: number
  onGround: boolean
  prevY: number
  lives: number
  score: number
  powerup: PowerupType | null
  powerupTimer: number
  invincible: number
  animState: AnimState
  dir: 1 | -1
  coyoteFrames: number
  jumpBuffer: number
}

export interface InputState {
  left: boolean
  right: boolean
  jump: boolean
  jumpJustPressed: boolean
}

export interface LevelData {
  id: number
  width: number
  bgSrc: string
  platforms: Platform[]
  enemySpawns: Array<{
    type: EnemyType
    x: number
    y: number
    patrolLeft: number
    patrolRight: number
  }>
  powerupSpawns: Array<{
    type: PowerupType
    x: number
    y: number
  }>
  goalX: number
}

export interface GameData {
  status: GameStatus
  levelIndex: number
  levelData: LevelData
  player: Player
  enemies: Enemy[]
  powerups: PowerupItem[]
  camera: number
  frameCount: number
}
```

- [ ] **Step 2: Commit**

```bash
cd /Users/Sara/zeynos-app
git add src/game-v2/types.ts
git commit -m "feat(game-v2): add shared types"
```

---

### Task 3: Create src/game-v2/input.ts + tests

**Files:**
- Create: `src/game-v2/input.ts`
- Create: `src/tests/game-v2/input.test.ts`

- [ ] **Step 1: Create input.ts**

Create `src/game-v2/input.ts`:

```typescript
import type { InputState } from './types'

export function createInputState(): InputState {
  return { left: false, right: false, jump: false, jumpJustPressed: false }
}

export function consumeJump(state: InputState): void {
  state.jumpJustPressed = false
}

export function attachInputListeners(state: InputState): () => void {
  const onKeyDown = (e: KeyboardEvent) => {
    if (e.code === 'ArrowLeft' || e.code === 'KeyA') state.left = true
    if (e.code === 'ArrowRight' || e.code === 'KeyD') state.right = true
    if (
      (e.code === 'ArrowUp' || e.code === 'KeyW' || e.code === 'Space') &&
      !e.repeat
    ) {
      state.jump = true
      state.jumpJustPressed = true
    }
  }

  const onKeyUp = (e: KeyboardEvent) => {
    if (e.code === 'ArrowLeft' || e.code === 'KeyA') state.left = false
    if (e.code === 'ArrowRight' || e.code === 'KeyD') state.right = false
    if (e.code === 'ArrowUp' || e.code === 'KeyW' || e.code === 'Space') {
      state.jump = false
    }
  }

  window.addEventListener('keydown', onKeyDown)
  window.addEventListener('keyup', onKeyUp)

  return () => {
    window.removeEventListener('keydown', onKeyDown)
    window.removeEventListener('keyup', onKeyUp)
  }
}

export function mergeTouchInput(
  keyboard: InputState,
  touch: { left: boolean; right: boolean; jump: boolean; jumpJustPressed: boolean } | undefined,
): InputState {
  if (!touch || (!touch.left && !touch.right && !touch.jump && !touch.jumpJustPressed)) {
    return keyboard
  }
  return {
    left: keyboard.left || touch.left,
    right: keyboard.right || touch.right,
    jump: keyboard.jump || touch.jump,
    jumpJustPressed: keyboard.jumpJustPressed || touch.jumpJustPressed,
  }
}
```

- [ ] **Step 2: Write the failing test**

Create `src/tests/game-v2/input.test.ts`:

```typescript
import { describe, it, expect, beforeEach } from 'vitest'
import { createInputState, attachInputListeners, consumeJump, mergeTouchInput } from '../../game-v2/input'

describe('createInputState', () => {
  it('starts with all inputs false', () => {
    const s = createInputState()
    expect(s.left).toBe(false)
    expect(s.right).toBe(false)
    expect(s.jump).toBe(false)
    expect(s.jumpJustPressed).toBe(false)
  })
})

describe('attachInputListeners', () => {
  it('sets left on ArrowLeft keydown and clears on keyup', () => {
    const s = createInputState()
    const detach = attachInputListeners(s)
    window.dispatchEvent(new KeyboardEvent('keydown', { code: 'ArrowLeft' }))
    expect(s.left).toBe(true)
    window.dispatchEvent(new KeyboardEvent('keyup', { code: 'ArrowLeft' }))
    expect(s.left).toBe(false)
    detach()
  })

  it('sets right on KeyD keydown and clears on keyup', () => {
    const s = createInputState()
    const detach = attachInputListeners(s)
    window.dispatchEvent(new KeyboardEvent('keydown', { code: 'KeyD' }))
    expect(s.right).toBe(true)
    window.dispatchEvent(new KeyboardEvent('keyup', { code: 'KeyD' }))
    expect(s.right).toBe(false)
    detach()
  })

  it('sets jump and jumpJustPressed on Space (non-repeat)', () => {
    const s = createInputState()
    const detach = attachInputListeners(s)
    window.dispatchEvent(new KeyboardEvent('keydown', { code: 'Space', repeat: false }))
    expect(s.jump).toBe(true)
    expect(s.jumpJustPressed).toBe(true)
    detach()
  })

  it('does not set jumpJustPressed on key repeat', () => {
    const s = createInputState()
    const detach = attachInputListeners(s)
    window.dispatchEvent(new KeyboardEvent('keydown', { code: 'Space', repeat: false }))
    consumeJump(s)
    window.dispatchEvent(new KeyboardEvent('keydown', { code: 'Space', repeat: true }))
    expect(s.jumpJustPressed).toBe(false)
    detach()
  })

  it('clears jump on Space keyup', () => {
    const s = createInputState()
    const detach = attachInputListeners(s)
    window.dispatchEvent(new KeyboardEvent('keydown', { code: 'Space', repeat: false }))
    window.dispatchEvent(new KeyboardEvent('keyup', { code: 'Space' }))
    expect(s.jump).toBe(false)
    detach()
  })
})

describe('consumeJump', () => {
  it('clears jumpJustPressed', () => {
    const s = createInputState()
    s.jumpJustPressed = true
    consumeJump(s)
    expect(s.jumpJustPressed).toBe(false)
  })
})

describe('mergeTouchInput', () => {
  it('returns keyboard when no touch active', () => {
    const kb = createInputState()
    kb.left = true
    const result = mergeTouchInput(kb, undefined)
    expect(result).toBe(kb)
  })

  it('ORs touch and keyboard inputs', () => {
    const kb = createInputState()
    kb.left = true
    const touch = { left: false, right: true, jump: false, jumpJustPressed: false }
    const result = mergeTouchInput(kb, touch)
    expect(result.left).toBe(true)
    expect(result.right).toBe(true)
  })
})
```

- [ ] **Step 3: Run tests to verify they pass**

```bash
cd /Users/Sara/zeynos-app
npx vitest run src/tests/game-v2/input.test.ts
```

Expected: All 7 tests PASS.

- [ ] **Step 4: Commit**

```bash
cd /Users/Sara/zeynos-app
git add src/game-v2/input.ts src/tests/game-v2/input.test.ts
git commit -m "feat(game-v2): add input module with keyboard and touch merging"
```

---

### Task 4: Create src/game-v2/physics.ts + tests

**Files:**
- Create: `src/game-v2/physics.ts`
- Create: `src/tests/game-v2/physics.test.ts`

- [ ] **Step 1: Create physics.ts**

Create `src/game-v2/physics.ts`:

```typescript
import type { Platform } from './types'

export const GRAVITY = 0.52
export const JUMP_VY = -12.5
export const MOVE_SPEED = 3.8
export const FRICTION_GROUND = 0.78
export const FRICTION_AIR = 0.92
export const MAX_FALL = 15
export const COYOTE_FRAMES = 7
export const JUMP_BUFFER_FRAMES = 8

export const GAME_WIDTH = 390
export const GAME_HEIGHT = 540
export const GROUND_Y = 460
export const GROUND_H = 80

export interface Bounds {
  x: number
  y: number
  w: number
  h: number
}

export function overlaps(a: Bounds, b: Bounds): boolean {
  return (
    a.x < b.x + b.w &&
    a.x + a.w > b.x &&
    a.y < b.y + b.h &&
    a.y + a.h > b.y
  )
}

// Returns new py and vy if player lands on top of platform, null if no landing.
// prevPY: player.y from LAST frame (before gravity was applied this frame).
export function resolveTopCollision(
  px: number,
  py: number,
  pw: number,
  ph: number,
  prevPY: number,
  vy: number,
  plat: Platform,
): { py: number; vy: number } | null {
  // Must overlap horizontally
  if (px + pw <= plat.x || px >= plat.x + plat.w) return null
  // Must overlap vertically right now
  if (py + ph <= plat.y || py >= plat.y + plat.h) return null
  // Player must have been above platform top last frame
  if (prevPY + ph > plat.y + 2) return null
  // Must be falling (or at rest)
  if (vy < 0) return null

  return { py: plat.y - ph, vy: 0 }
}

export function clampCamera(camX: number, levelWidth: number): number {
  return Math.max(0, Math.min(camX, levelWidth - GAME_WIDTH))
}
```

- [ ] **Step 2: Write failing tests**

Create `src/tests/game-v2/physics.test.ts`:

```typescript
import { describe, it, expect } from 'vitest'
import { overlaps, resolveTopCollision, clampCamera } from '../../game-v2/physics'

describe('overlaps', () => {
  it('returns true when rects overlap', () => {
    expect(overlaps({ x: 0, y: 0, w: 10, h: 10 }, { x: 5, y: 5, w: 10, h: 10 })).toBe(true)
  })

  it('returns false when rects are adjacent (touching, not overlapping)', () => {
    expect(overlaps({ x: 0, y: 0, w: 10, h: 10 }, { x: 10, y: 0, w: 10, h: 10 })).toBe(false)
  })

  it('returns false when rects are apart', () => {
    expect(overlaps({ x: 0, y: 0, w: 10, h: 10 }, { x: 20, y: 20, w: 10, h: 10 })).toBe(false)
  })
})

describe('resolveTopCollision', () => {
  const plat = { x: 100, y: 200, w: 100, h: 20 }

  it('snaps player to top of platform when falling through', () => {
    // Player was above (prevPY=195), now overlaps (py=205)
    const result = resolveTopCollision(110, 205, 32, 48, 195, 3, plat)
    expect(result).not.toBeNull()
    expect(result!.py).toBe(200 - 48) // plat.y - ph
    expect(result!.vy).toBe(0)
  })

  it('returns null when player approaches from below', () => {
    // prevPY=210 (was below), now overlaps at 195
    const result = resolveTopCollision(110, 195, 32, 48, 210, -3, plat)
    expect(result).toBeNull()
  })

  it('returns null when no horizontal overlap', () => {
    // Player is to the left of platform
    const result = resolveTopCollision(0, 205, 32, 48, 195, 3, plat)
    expect(result).toBeNull()
  })

  it('returns null when player is rising (vy < 0)', () => {
    const result = resolveTopCollision(110, 205, 32, 48, 195, -5, plat)
    expect(result).toBeNull()
  })
})

describe('clampCamera', () => {
  it('does not go below 0', () => {
    expect(clampCamera(-10, 2000)).toBe(0)
  })

  it('does not exceed levelWidth - GAME_WIDTH', () => {
    expect(clampCamera(5000, 2000)).toBe(2000 - 390)
  })

  it('passes through valid values', () => {
    expect(clampCamera(300, 2000)).toBe(300)
  })
})
```

- [ ] **Step 3: Run tests**

```bash
cd /Users/Sara/zeynos-app
npx vitest run src/tests/game-v2/physics.test.ts
```

Expected: All 8 tests PASS.

- [ ] **Step 4: Commit**

```bash
cd /Users/Sara/zeynos-app
git add src/game-v2/physics.ts src/tests/game-v2/physics.test.ts
git commit -m "feat(game-v2): add physics pure functions with tests"
```

---

### Task 5: Create src/game-v2/sprites.ts

**Files:**
- Create: `src/game-v2/sprites.ts`

No unit tests for this module — it wraps the browser Image API which requires a real DOM with actual images.

- [ ] **Step 1: Create sprites.ts**

Create `src/game-v2/sprites.ts`:

```typescript
import type { Player, Enemy, PowerupItem } from './types'
import { GAME_WIDTH, GAME_HEIGHT } from './physics'

const _cache: Record<string, HTMLImageElement> = {}

function img(src: string): HTMLImageElement {
  if (_cache[src]) return _cache[src]
  const el = new Image()
  el.src = src
  _cache[src] = el
  return el
}

export function preloadAll(): void {
  const paths = [
    '/game/hero/idle.png', '/game/hero/run.png', '/game/hero/jump.png',
    '/game/hero/chili_idle.png', '/game/hero/chili_run.png', '/game/hero/chili_jump.png',
    '/game/hero/garlic_idle.png', '/game/hero/garlic_run.png', '/game/hero/garlic_jump.png',
    '/game/hero/mega_idle.png', '/game/hero/mega_run.png', '/game/hero/mega_jump.png',
    '/game/enemies/onion_idle.png', '/game/enemies/onion_run.png',
    '/game/enemies/fries_idle.png', '/game/enemies/fries_run.png',
    '/game/enemies/sauce_idle.png', '/game/enemies/sauce_run.png',
    '/game/enemies/scooter_idle.png', '/game/enemies/scooter_run.png',
    '/game/powerups/chili.png', '/game/powerups/garlic.png', '/game/powerups/mega.png',
    '/game/bg/bg1.png', '/game/bg/bg2.png', '/game/bg/bg3.png',
  ]
  paths.forEach(img)
}

function heroSrc(player: Player): string {
  const state = player.animState
  const p = player.powerup
  if (p === 'chili') return `/game/hero/chili_${state}.png`
  if (p === 'garlic') return `/game/hero/garlic_${state}.png`
  if (p === 'mega') return `/game/hero/mega_${state}.png`
  return `/game/hero/${state}.png`
}

export function drawBackground(ctx: CanvasRenderingContext2D, bgSrc: string, camera: number): void {
  const bg = img(bgSrc)
  if (!bg.complete || bg.naturalWidth === 0) {
    ctx.fillStyle = '#1a1a2e'
    ctx.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT)
    return
  }
  // Parallax scroll at 30% of camera speed
  const parallaxX = -(camera * 0.3) % bg.naturalWidth
  // Draw up to 2 tiles to fill width
  for (let i = 0; i <= Math.ceil(GAME_WIDTH / bg.naturalWidth) + 1; i++) {
    ctx.drawImage(bg, parallaxX + i * bg.naturalWidth, 0, bg.naturalWidth, GAME_HEIGHT)
  }
}

export function drawPlayer(ctx: CanvasRenderingContext2D, player: Player, camera: number): void {
  // Blink during invincibility
  if (player.invincible > 0 && Math.floor(player.invincible / 5) % 2 === 0) return

  const sx = player.x - camera
  const sy = player.y
  const src = heroSrc(player)
  const image = img(src)

  ctx.save()
  if (player.dir === -1) {
    // Flip horizontally
    ctx.translate(sx + player.w, sy)
    ctx.scale(-1, 1)
    if (image.complete && image.naturalWidth > 0) {
      ctx.drawImage(image, 0, 0, player.w, player.h)
    } else {
      ctx.fillStyle = '#f97316'
      ctx.fillRect(0, 0, player.w, player.h)
    }
  } else {
    ctx.translate(sx, sy)
    if (image.complete && image.naturalWidth > 0) {
      ctx.drawImage(image, 0, 0, player.w, player.h)
    } else {
      ctx.fillStyle = '#f97316'
      ctx.fillRect(0, 0, player.w, player.h)
    }
  }
  ctx.restore()
}

export function drawEnemy(ctx: CanvasRenderingContext2D, enemy: Enemy, camera: number): void {
  const sx = enemy.x - camera
  const sy = enemy.y
  const state = enemy.animState === 'idle' ? 'idle' : 'run'
  const src = `/game/enemies/${enemy.type}_${state}.png`
  const image = img(src)

  ctx.save()
  if (enemy.dir === -1) {
    ctx.translate(sx + enemy.w, sy)
    ctx.scale(-1, 1)
    if (image.complete && image.naturalWidth > 0) {
      ctx.drawImage(image, 0, 0, enemy.w, enemy.h)
    } else {
      ctx.fillStyle = '#dc2626'
      ctx.fillRect(0, 0, enemy.w, enemy.h)
    }
  } else {
    ctx.translate(sx, sy)
    if (image.complete && image.naturalWidth > 0) {
      ctx.drawImage(image, 0, 0, enemy.w, enemy.h)
    } else {
      ctx.fillStyle = '#dc2626'
      ctx.fillRect(0, 0, enemy.w, enemy.h)
    }
  }
  ctx.restore()
}

export function drawPowerup(ctx: CanvasRenderingContext2D, item: PowerupItem, camera: number): void {
  if (item.collected) return
  const sx = item.x - camera
  const image = img(`/game/powerups/${item.type}.png`)
  if (image.complete && image.naturalWidth > 0) {
    ctx.drawImage(image, sx, item.y, item.w, item.h)
  } else {
    ctx.fillStyle = '#facc15'
    ctx.fillRect(sx, item.y, item.w, item.h)
  }
}

export function drawPlatform(ctx: CanvasRenderingContext2D, plat: { x: number; y: number; w: number; h: number }, camera: number): void {
  const sx = plat.x - camera
  ctx.fillStyle = '#4b2e1a'
  ctx.fillRect(sx, plat.y, plat.w, plat.h)
  ctx.fillStyle = '#7c4a2a'
  ctx.fillRect(sx, plat.y, plat.w, 6)
}

export function drawGoalFlag(ctx: CanvasRenderingContext2D, goalX: number, camera: number, frameCount: number): void {
  const sx = goalX - camera
  if (sx < -40 || sx > GAME_WIDTH + 40) return
  // Pole
  ctx.fillStyle = '#d1d5db'
  ctx.fillRect(sx, GAME_HEIGHT - 400, 4, 340)
  // Flag waving
  const wave = Math.sin(frameCount * 0.12) * 6
  ctx.fillStyle = '#E63946'
  ctx.beginPath()
  ctx.moveTo(sx + 4, GAME_HEIGHT - 390)
  ctx.lineTo(sx + 54 + wave, GAME_HEIGHT - 365 + wave * 0.3)
  ctx.lineTo(sx + 4, GAME_HEIGHT - 340)
  ctx.fill()
}

export function drawHUD(
  ctx: CanvasRenderingContext2D,
  lives: number,
  score: number,
  levelName: string,
): void {
  ctx.fillStyle = 'rgba(0,0,0,0.55)'
  ctx.fillRect(0, 0, GAME_WIDTH, 36)

  ctx.fillStyle = '#f97316'
  ctx.font = 'bold 14px Montserrat, sans-serif'
  ctx.textAlign = 'left'
  ctx.fillText(`HP: ${'♥'.repeat(lives)}${'♡'.repeat(Math.max(0, 3 - lives))}`, 8, 23)

  ctx.fillStyle = '#ffffff'
  ctx.textAlign = 'center'
  ctx.fillText(levelName, GAME_WIDTH / 2, 23)

  ctx.fillStyle = '#facc15'
  ctx.textAlign = 'right'
  ctx.fillText(`${score}`, GAME_WIDTH - 8, 23)
}

export function drawGameOver(ctx: CanvasRenderingContext2D, score: number): void {
  ctx.fillStyle = 'rgba(0,0,0,0.72)'
  ctx.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT)
  ctx.fillStyle = '#E63946'
  ctx.font = 'bold 36px Montserrat, sans-serif'
  ctx.textAlign = 'center'
  ctx.fillText('GAME OVER', GAME_WIDTH / 2, GAME_HEIGHT / 2 - 20)
  ctx.fillStyle = '#ffffff'
  ctx.font = '18px Inter, sans-serif'
  ctx.fillText(`Score: ${score}`, GAME_WIDTH / 2, GAME_HEIGHT / 2 + 16)
  ctx.font = '14px Inter, sans-serif'
  ctx.fillStyle = '#d1d5db'
  ctx.fillText('Tryk for at spille igen', GAME_WIDTH / 2, GAME_HEIGHT / 2 + 48)
}

export function drawLevelComplete(ctx: CanvasRenderingContext2D, levelName: string, score: number): void {
  ctx.fillStyle = 'rgba(0,0,0,0.72)'
  ctx.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT)
  ctx.fillStyle = '#22c55e'
  ctx.font = 'bold 28px Montserrat, sans-serif'
  ctx.textAlign = 'center'
  ctx.fillText('LEVEL GENNEMFOERT!', GAME_WIDTH / 2, GAME_HEIGHT / 2 - 20)
  ctx.fillStyle = '#ffffff'
  ctx.font = '18px Inter, sans-serif'
  ctx.fillText(`Score: ${score}`, GAME_WIDTH / 2, GAME_HEIGHT / 2 + 16)
  ctx.fillStyle = '#d1d5db'
  ctx.font = '14px Inter, sans-serif'
  ctx.fillText('Tryk for naeste niveau', GAME_WIDTH / 2, GAME_HEIGHT / 2 + 48)
}

export function drawVictory(ctx: CanvasRenderingContext2D, score: number): void {
  ctx.fillStyle = 'rgba(16,24,39,0.88)'
  ctx.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT)
  ctx.fillStyle = '#facc15'
  ctx.font = 'bold 32px Montserrat, sans-serif'
  ctx.textAlign = 'center'
  ctx.fillText('DU VANDT!', GAME_WIDTH / 2, GAME_HEIGHT / 2 - 40)
  ctx.fillStyle = '#ffffff'
  ctx.font = '18px Inter, sans-serif'
  ctx.fillText(`Score: ${score}`, GAME_WIDTH / 2, GAME_HEIGHT / 2 + 4)
  ctx.fillStyle = '#22c55e'
  ctx.font = 'bold 16px Inter, sans-serif'
  ctx.fillText('Du far et gratis stempel!', GAME_WIDTH / 2, GAME_HEIGHT / 2 + 36)
  ctx.fillStyle = '#d1d5db'
  ctx.font = '14px Inter, sans-serif'
  ctx.fillText('Tryk for at fortsaette', GAME_WIDTH / 2, GAME_HEIGHT / 2 + 64)
}
```

- [ ] **Step 2: Commit**

```bash
cd /Users/Sara/zeynos-app
git add src/game-v2/sprites.ts
git commit -m "feat(game-v2): add PNG preloader and draw helpers"
```

---

### Task 6: Create src/game-v2/levels.ts + tests

**Files:**
- Create: `src/game-v2/levels.ts`
- Create: `src/tests/game-v2/levels.test.ts`

- [ ] **Step 1: Create levels.ts**

Create `src/game-v2/levels.ts`:

```typescript
import type { LevelData } from './types'
import { GAME_WIDTH, GAME_HEIGHT, GROUND_Y } from './physics'

const GROUND_PLAT = { x: 0, y: GROUND_Y, w: 99999, h: GAME_HEIGHT - GROUND_Y }

const LEVEL_1: LevelData = {
  id: 1,
  width: 3200,
  bgSrc: '/game/bg/bg1.png',
  platforms: [
    GROUND_PLAT,
    { x: 400,  y: 340, w: 160, h: 20 },
    { x: 700,  y: 280, w: 120, h: 20 },
    { x: 1000, y: 320, w: 180, h: 20 },
    { x: 1400, y: 260, w: 140, h: 20 },
    { x: 1700, y: 310, w: 120, h: 20 },
    { x: 2000, y: 340, w: 160, h: 20 },
    { x: 2300, y: 280, w: 140, h: 20 },
    { x: 2600, y: 320, w: 120, h: 20 },
  ],
  enemySpawns: [
    { type: 'onion',  x: 500,  y: GROUND_Y - 48, patrolLeft: 420, patrolRight: 700 },
    { type: 'fries',  x: 900,  y: GROUND_Y - 48, patrolLeft: 820, patrolRight: 1100 },
    { type: 'onion',  x: 1300, y: GROUND_Y - 48, patrolLeft: 1200, patrolRight: 1500 },
    { type: 'sauce',  x: 1800, y: GROUND_Y - 48, patrolLeft: 1700, patrolRight: 2000 },
    { type: 'onion',  x: 2400, y: GROUND_Y - 48, patrolLeft: 2300, patrolRight: 2600 },
  ],
  powerupSpawns: [
    { type: 'chili',  x: 420, y: 300 },
    { type: 'garlic', x: 1020, y: 280 },
    { type: 'mega',   x: 2020, y: 300 },
  ],
  goalX: 3050,
}

const LEVEL_2: LevelData = {
  id: 2,
  width: 3800,
  bgSrc: '/game/bg/bg2.png',
  platforms: [
    GROUND_PLAT,
    { x: 350,  y: 320, w: 140, h: 20 },
    { x: 600,  y: 260, w: 100, h: 20 },
    { x: 850,  y: 300, w: 120, h: 20 },
    // Gap: 1050-1200 (no ground; platforms span it)
    { x: 1050, y: 350, w: 80,  h: 20 },
    { x: 1220, y: 300, w: 120, h: 20 },
    { x: 1500, y: 260, w: 140, h: 20 },
    { x: 1800, y: 310, w: 120, h: 20 },
    { x: 2100, y: 280, w: 160, h: 20 },
    { x: 2500, y: 320, w: 140, h: 20 },
    { x: 2800, y: 260, w: 120, h: 20 },
    { x: 3100, y: 300, w: 140, h: 20 },
  ],
  enemySpawns: [
    { type: 'onion',   x: 450,  y: GROUND_Y - 48, patrolLeft: 370, patrolRight: 600 },
    { type: 'sauce',   x: 700,  y: GROUND_Y - 48, patrolLeft: 620, patrolRight: 900 },
    { type: 'fries',   x: 1100, y: GROUND_Y - 48, patrolLeft: 1000, patrolRight: 1300 },
    { type: 'onion',   x: 1600, y: GROUND_Y - 48, patrolLeft: 1520, patrolRight: 1800 },
    { type: 'scooter', x: 2200, y: GROUND_Y - 48, patrolLeft: 2100, patrolRight: 2600 },
    { type: 'fries',   x: 2900, y: GROUND_Y - 48, patrolLeft: 2820, patrolRight: 3100 },
    { type: 'sauce',   x: 3300, y: GROUND_Y - 48, patrolLeft: 3200, patrolRight: 3500 },
  ],
  powerupSpawns: [
    { type: 'chili',  x: 370, y: 280 },
    { type: 'garlic', x: 1520, y: 220 },
    { type: 'mega',   x: 2820, y: 220 },
  ],
  goalX: 3650,
}

const LEVEL_3: LevelData = {
  id: 3,
  width: 4400,
  bgSrc: '/game/bg/bg3.png',
  platforms: [
    GROUND_PLAT,
    { x: 300,  y: 340, w: 120, h: 20 },
    { x: 550,  y: 280, w: 100, h: 20 },
    { x: 800,  y: 310, w: 140, h: 20 },
    { x: 1100, y: 260, w: 120, h: 20 },
    { x: 1400, y: 300, w: 140, h: 20 },
    { x: 1700, y: 260, w: 120, h: 20 },
    { x: 2000, y: 320, w: 160, h: 20 },
    { x: 2350, y: 280, w: 120, h: 20 },
    { x: 2700, y: 300, w: 140, h: 20 },
    { x: 3000, y: 260, w: 120, h: 20 },
    { x: 3300, y: 310, w: 140, h: 20 },
    { x: 3700, y: 340, w: 120, h: 20 },
  ],
  enemySpawns: [
    { type: 'scooter', x: 400,  y: GROUND_Y - 48, patrolLeft: 320, patrolRight: 700 },
    { type: 'sauce',   x: 700,  y: GROUND_Y - 48, patrolLeft: 620, patrolRight: 900 },
    { type: 'fries',   x: 1000, y: GROUND_Y - 48, patrolLeft: 920, patrolRight: 1200 },
    { type: 'scooter', x: 1500, y: GROUND_Y - 48, patrolLeft: 1420, patrolRight: 1800 },
    { type: 'onion',   x: 1900, y: GROUND_Y - 48, patrolLeft: 1820, patrolRight: 2100 },
    { type: 'scooter', x: 2500, y: GROUND_Y - 48, patrolLeft: 2400, patrolRight: 2900 },
    { type: 'fries',   x: 3000, y: GROUND_Y - 48, patrolLeft: 2920, patrolRight: 3200 },
    { type: 'sauce',   x: 3400, y: GROUND_Y - 48, patrolLeft: 3320, patrolRight: 3700 },
    { type: 'scooter', x: 3900, y: GROUND_Y - 48, patrolLeft: 3800, patrolRight: 4100 },
  ],
  powerupSpawns: [
    { type: 'chili',  x: 570, y: 240 },
    { type: 'garlic', x: 1720, y: 220 },
    { type: 'mega',   x: 3320, y: 270 },
  ],
  goalX: 4250,
}

export const LEVELS: LevelData[] = [LEVEL_1, LEVEL_2, LEVEL_3]

export function getLevel(index: number): LevelData {
  return LEVELS[index] ?? LEVELS[0]
}
```

- [ ] **Step 2: Write tests**

Create `src/tests/game-v2/levels.test.ts`:

```typescript
import { describe, it, expect } from 'vitest'
import { LEVELS, getLevel } from '../../game-v2/levels'
import { GAME_WIDTH } from '../../game-v2/physics'

describe('LEVELS', () => {
  it('has exactly 3 levels', () => {
    expect(LEVELS).toHaveLength(3)
  })

  LEVELS.forEach((level, i) => {
    describe(`Level ${i + 1}`, () => {
      it('has a bgSrc string', () => {
        expect(typeof level.bgSrc).toBe('string')
        expect(level.bgSrc.length).toBeGreaterThan(0)
      })

      it('has goalX within level width', () => {
        expect(level.goalX).toBeLessThan(level.width)
        expect(level.goalX).toBeGreaterThan(GAME_WIDTH)
      })

      it('all enemy patrol bounds are within level width', () => {
        for (const spawn of level.enemySpawns) {
          expect(spawn.patrolLeft).toBeGreaterThanOrEqual(0)
          expect(spawn.patrolRight).toBeLessThanOrEqual(level.width)
          expect(spawn.patrolLeft).toBeLessThan(spawn.patrolRight)
        }
      })

      it('all platforms have positive dimensions', () => {
        for (const plat of level.platforms) {
          expect(plat.w).toBeGreaterThan(0)
          expect(plat.h).toBeGreaterThan(0)
        }
      })
    })
  })
})

describe('getLevel', () => {
  it('returns level by index', () => {
    expect(getLevel(0).id).toBe(1)
    expect(getLevel(2).id).toBe(3)
  })

  it('returns level 0 for out-of-bounds index', () => {
    expect(getLevel(99).id).toBe(1)
  })
})
```

- [ ] **Step 3: Run tests**

```bash
cd /Users/Sara/zeynos-app
npx vitest run src/tests/game-v2/levels.test.ts
```

Expected: All tests PASS.

- [ ] **Step 4: Commit**

```bash
cd /Users/Sara/zeynos-app
git add src/game-v2/levels.ts src/tests/game-v2/levels.test.ts
git commit -m "feat(game-v2): add 3 level definitions with tests"
```

---

### Task 7: Create src/game-v2/player.ts

**Files:**
- Create: `src/game-v2/player.ts`

- [ ] **Step 1: Create player.ts**

Create `src/game-v2/player.ts`:

```typescript
import type { Player, InputState, Platform, PowerupItem } from './types'
import {
  GRAVITY, JUMP_VY, MOVE_SPEED, FRICTION_GROUND, FRICTION_AIR,
  MAX_FALL, COYOTE_FRAMES, JUMP_BUFFER_FRAMES,
  GAME_HEIGHT, GROUND_Y,
  resolveTopCollision, overlaps,
} from './physics'
import { consumeJump } from './input'

const PLAYER_W = 32
const PLAYER_H = 48
const POWERUP_DURATION = 480 // frames (~8s at 60fps)
const INVINCIBLE_FRAMES = 120

export function createPlayer(): Player {
  return {
    x: 80, y: GROUND_Y - PLAYER_H,
    w: PLAYER_W, h: PLAYER_H,
    vx: 0, vy: 0,
    onGround: false,
    prevY: GROUND_Y - PLAYER_H,
    lives: 3,
    score: 0,
    powerup: null,
    powerupTimer: 0,
    invincible: 0,
    animState: 'idle',
    dir: 1,
    coyoteFrames: 0,
    jumpBuffer: 0,
  }
}

export function updatePlayer(
  player: Player,
  input: InputState,
  platforms: Platform[],
  powerupItems: PowerupItem[],
  dt: number,
): void {
  // --- Powerup timer ---
  if (player.powerupTimer > 0) {
    player.powerupTimer -= dt
    if (player.powerupTimer <= 0) {
      player.powerup = null
      player.powerupTimer = 0
    }
  }

  // --- Invincibility ---
  if (player.invincible > 0) player.invincible -= dt

  // --- Speed multiplier from powerup ---
  const speedMult = player.powerup === 'chili' ? 1.7 : player.powerup === 'mega' ? 1.3 : 1.0

  // --- Horizontal movement ---
  if (input.left) {
    player.vx -= MOVE_SPEED * speedMult * (player.onGround ? 1 : AIR_RATIO) * dt
    player.dir = -1
  } else if (input.right) {
    player.vx += MOVE_SPEED * speedMult * (player.onGround ? 1 : AIR_RATIO) * dt
    player.dir = 1
  }

  // Friction
  const fric = player.onGround ? FRICTION_GROUND : FRICTION_AIR
  player.vx *= Math.pow(fric, dt)

  // Clamp horizontal speed
  const maxVx = MOVE_SPEED * speedMult * 1.2
  if (player.vx > maxVx) player.vx = maxVx
  if (player.vx < -maxVx) player.vx = -maxVx

  // --- Coyote time ---
  if (player.onGround) {
    player.coyoteFrames = COYOTE_FRAMES
  } else if (player.coyoteFrames > 0) {
    player.coyoteFrames -= dt
  }

  // --- Jump buffer ---
  if (input.jumpJustPressed) {
    player.jumpBuffer = JUMP_BUFFER_FRAMES
    consumeJump(input)
  }
  if (player.jumpBuffer > 0) player.jumpBuffer -= dt

  // --- Jump ---
  if (player.jumpBuffer > 0 && player.coyoteFrames > 0) {
    player.vy = JUMP_VY
    player.coyoteFrames = 0
    player.jumpBuffer = 0
    player.onGround = false
  }

  // --- Gravity ---
  player.vy = Math.min(player.vy + GRAVITY * dt, MAX_FALL)

  // --- Move ---
  player.prevY = player.y
  player.x += player.vx * dt
  player.y += player.vy * dt

  // --- Clamp left ---
  if (player.x < 0) { player.x = 0; player.vx = 0 }

  // --- Platform collision ---
  player.onGround = false
  for (const plat of platforms) {
    const result = resolveTopCollision(player.x, player.y, player.w, player.h, player.prevY, player.vy, plat)
    if (result) {
      player.y = result.py
      player.vy = result.vy
      player.onGround = true
    }
  }

  // --- Fall out of world ---
  if (player.y > GAME_HEIGHT + 100) {
    hurtPlayer(player)
    player.x = 80
    player.y = GROUND_Y - player.h
    player.vx = 0
    player.vy = 0
  }

  // --- Powerup collection ---
  for (const item of powerupItems) {
    if (!item.collected && overlaps(player, item)) {
      item.collected = true
      player.powerup = item.type
      player.powerupTimer = POWERUP_DURATION
      if (item.type === 'mega') {
        player.w = 48
        player.h = 64
      }
    }
  }

  // Reset mega size when powerup ends
  if (!player.powerup && (player.w !== PLAYER_W || player.h !== PLAYER_H)) {
    player.w = PLAYER_W
    player.h = PLAYER_H
  }

  // --- Anim state ---
  if (!player.onGround) {
    player.animState = 'jump'
  } else if (Math.abs(player.vx) > 0.3) {
    player.animState = 'run'
  } else {
    player.animState = 'idle'
  }
}

const AIR_RATIO = 0.6

export function hurtPlayer(player: Player): void {
  if (player.invincible > 0) return
  if (player.powerup === 'garlic') {
    player.powerup = null
    player.powerupTimer = 0
    player.invincible = INVINCIBLE_FRAMES
    return
  }
  player.lives -= 1
  player.invincible = INVINCIBLE_FRAMES
  player.powerup = null
  player.powerupTimer = 0
  player.w = PLAYER_W
  player.h = PLAYER_H
}

export function addScore(player: Player, points: number): void {
  player.score += points
}
```

- [ ] **Step 2: Commit**

```bash
cd /Users/Sara/zeynos-app
git add src/game-v2/player.ts
git commit -m "feat(game-v2): add player update logic"
```

---

### Task 8: Create src/game-v2/enemies.ts

**Files:**
- Create: `src/game-v2/enemies.ts`

- [ ] **Step 1: Create enemies.ts**

Create `src/game-v2/enemies.ts`:

```typescript
import type { Enemy, Player, Platform, LevelData } from './types'
import { GRAVITY, MAX_FALL, GROUND_Y, resolveTopCollision, overlaps } from './physics'
import { hurtPlayer, addScore } from './player'

const SPEEDS: Record<string, number> = {
  onion: 1.4,
  fries: 2.2,
  sauce: 1.6,
  scooter: 4.0,
}

const SIZES: Record<string, { w: number; h: number }> = {
  onion:   { w: 36, h: 44 },
  fries:   { w: 32, h: 44 },
  sauce:   { w: 36, h: 48 },
  scooter: { w: 54, h: 44 },
}

export function spawnEnemies(levelData: LevelData): Enemy[] {
  return levelData.enemySpawns.map((spawn) => ({
    x: spawn.x,
    y: spawn.y,
    w: SIZES[spawn.type].w,
    h: SIZES[spawn.type].h,
    vx: -SPEEDS[spawn.type],
    vy: 0,
    onGround: false,
    alive: true,
    type: spawn.type,
    animState: 'run' as const,
    dir: -1 as const,
    patrolLeft: spawn.patrolLeft,
    patrolRight: spawn.patrolRight,
  }))
}

export function spawnPowerups(levelData: LevelData) {
  return levelData.powerupSpawns.map((spawn) => ({
    x: spawn.x,
    y: spawn.y,
    w: 32,
    h: 32,
    type: spawn.type,
    collected: false,
  }))
}

export function updateEnemies(
  enemies: Enemy[],
  player: Player,
  platforms: Platform[],
  dt: number,
): void {
  for (const enemy of enemies) {
    if (!enemy.alive) continue

    // Patrol: reverse at edges
    enemy.x += enemy.vx * dt
    if (enemy.x <= enemy.patrolLeft) {
      enemy.x = enemy.patrolLeft
      enemy.vx = Math.abs(enemy.vx)
      enemy.dir = 1
    }
    if (enemy.x + enemy.w >= enemy.patrolRight) {
      enemy.x = enemy.patrolRight - enemy.w
      enemy.vx = -Math.abs(enemy.vx)
      enemy.dir = -1
    }

    // Gravity
    enemy.vy = Math.min(enemy.vy + GRAVITY * dt, MAX_FALL)
    const prevY = enemy.y
    enemy.y += enemy.vy * dt
    enemy.onGround = false
    for (const plat of platforms) {
      const result = resolveTopCollision(enemy.x, enemy.y, enemy.w, enemy.h, prevY, enemy.vy, plat)
      if (result) {
        enemy.y = result.py
        enemy.vy = result.vy
        enemy.onGround = true
      }
    }

    // Anim
    enemy.animState = Math.abs(enemy.vx) > 0.1 ? 'run' : 'idle'

    // Stomp detection: player bottom hits enemy top
    if (overlaps(player, enemy)) {
      const playerBottom = player.y + player.h
      const enemyTop = enemy.y
      const wasAbove = player.prevY + player.h <= enemy.y + 8
      if (wasAbove && player.vy >= 0) {
        // Stomp
        enemy.alive = false
        player.vy = -8
        addScore(player, 50)
      } else {
        hurtPlayer(player)
      }
    }
  }
}
```

- [ ] **Step 2: Commit**

```bash
cd /Users/Sara/zeynos-app
git add src/game-v2/enemies.ts
git commit -m "feat(game-v2): add enemy patrol AI and stomp detection"
```

---

### Task 9: Create src/game-v2/engine.ts

**Files:**
- Create: `src/game-v2/engine.ts`

- [ ] **Step 1: Create engine.ts**

Create `src/game-v2/engine.ts`:

```typescript
import type { GameData, InputState, LevelData, Player, Enemy, PowerupItem } from './types'
import { GAME_WIDTH, GAME_HEIGHT, GROUND_Y, clampCamera } from './physics'
import { createPlayer, updatePlayer } from './player'
import { spawnEnemies, spawnPowerups, updateEnemies } from './enemies'
import { getLevel } from './levels'
import {
  preloadAll,
  drawBackground, drawPlatform, drawGoalFlag,
  drawPlayer, drawEnemy, drawPowerup,
  drawHUD, drawGameOver, drawLevelComplete, drawVictory,
} from './sprites'

export function createGameData(levelIndex: number): GameData {
  const levelData = getLevel(levelIndex)
  const player = createPlayer()
  const enemies = spawnEnemies(levelData)
  const powerups = spawnPowerups(levelData) as PowerupItem[]

  return {
    status: 'playing',
    levelIndex,
    levelData,
    player,
    enemies,
    powerups,
    camera: 0,
    frameCount: 0,
  }
}

export function updateGame(data: GameData, input: InputState, dt: number): void {
  if (data.status !== 'playing') return

  updatePlayer(data.player, input, data.levelData.platforms, data.powerups, dt)
  updateEnemies(data.enemies, data.player, data.levelData.platforms, dt)

  // Camera follow
  const targetCam = data.player.x - GAME_WIDTH * 0.35
  data.camera += (targetCam - data.camera) * 0.12 * dt
  data.camera = clampCamera(data.camera, data.levelData.width)

  data.frameCount++

  // Goal check
  if (data.player.x + data.player.w >= data.levelData.goalX) {
    data.status = data.levelIndex >= 2 ? 'victory' : 'levelComplete'
  }

  // Game over check
  if (data.player.lives <= 0) {
    data.status = 'gameOver'
  }
}

export function renderFrame(ctx: CanvasRenderingContext2D, data: GameData): void {
  ctx.clearRect(0, 0, GAME_WIDTH, GAME_HEIGHT)

  drawBackground(ctx, data.levelData.bgSrc, data.camera)

  for (const plat of data.levelData.platforms) {
    drawPlatform(ctx, plat, data.camera)
  }

  drawGoalFlag(ctx, data.levelData.goalX, data.camera, data.frameCount)

  for (const item of data.powerups) {
    drawPowerup(ctx, item, data.camera)
  }

  for (const enemy of data.enemies) {
    if (enemy.alive) drawEnemy(ctx, enemy, data.camera)
  }

  drawPlayer(ctx, data.player, data.camera)

  drawHUD(ctx, data.player.lives, data.player.score, `Level ${data.levelData.id}`)

  if (data.status === 'gameOver') drawGameOver(ctx, data.player.score)
  if (data.status === 'levelComplete') drawLevelComplete(ctx, `Level ${data.levelData.id}`, data.player.score)
  if (data.status === 'victory') drawVictory(ctx, data.player.score)
}

export { preloadAll }
```

- [ ] **Step 2: Commit**

```bash
cd /Users/Sara/zeynos-app
git add src/game-v2/engine.ts
git commit -m "feat(game-v2): add game loop, updateGame, renderFrame"
```

---

### Task 10: Create src/game-v2/index.tsx (React canvas component)

**Files:**
- Create: `src/game-v2/index.tsx`

- [ ] **Step 1: Create index.tsx**

Create `src/game-v2/index.tsx`:

```typescript
import React, { useRef, useEffect, useCallback, useState } from 'react'
import { GAME_WIDTH, GAME_HEIGHT } from './physics'
import { createInputState, attachInputListeners, mergeTouchInput } from './input'
import { createGameData, updateGame, renderFrame, preloadAll } from './engine'
import type { GameData } from './types'

interface GameV2Props {
  onVictory: () => void
  onMenu: () => void
}

type TouchInput = { left: boolean; right: boolean; jump: boolean; jumpJustPressed: boolean }

export default function GameV2({ onVictory, onMenu }: GameV2Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const gameRef = useRef<GameData | null>(null)
  const rafRef = useRef<number>(0)
  const inputRef = useRef(createInputState())
  const touchRef = useRef<TouchInput>({ left: false, right: false, jump: false, jumpJustPressed: false })
  const lastTimeRef = useRef<number>(0)
  const callbackFiredRef = useRef(false)
  const [levelIndex, setLevelIndex] = useState(0)

  const startLevel = useCallback((idx: number) => {
    callbackFiredRef.current = false
    gameRef.current = createGameData(idx)
    setLevelIndex(idx)
  }, [])

  // Click/tap on game over or level complete screen
  const handleCanvasClick = useCallback(() => {
    const data = gameRef.current
    if (!data) return
    if (data.status === 'gameOver') {
      startLevel(0)
    } else if (data.status === 'levelComplete') {
      const carriedScore = data.player.score
      const carriedLives = data.player.lives
      startLevel(data.levelIndex + 1)
      if (gameRef.current) {
        gameRef.current.player.score = carriedScore
        gameRef.current.player.lives = carriedLives
      }
    }
  }, [startLevel])

  useEffect(() => {
    preloadAll()
    startLevel(0)

    const canvas = canvasRef.current
    if (canvas) {
      canvas.style.imageRendering = 'pixelated'
    }

    const detachKeys = attachInputListeners(inputRef.current)

    const loop = (ts: number) => {
      rafRef.current = requestAnimationFrame(loop)
      const ctx = canvasRef.current?.getContext('2d')
      const data = gameRef.current
      if (!ctx || !data) return

      const raw = ts - lastTimeRef.current
      const dt = Math.min(raw / 16.667, 3)
      lastTimeRef.current = ts

      const merged = mergeTouchInput(inputRef.current, touchRef.current)
      if (touchRef.current.jumpJustPressed) touchRef.current.jumpJustPressed = false

      const prevStatus = data.status
      updateGame(data, merged, dt)

      if (!callbackFiredRef.current && data.status === 'victory' && prevStatus !== 'victory') {
        callbackFiredRef.current = true
        setTimeout(onVictory, 1800)
      }

      renderFrame(ctx, data)
    }

    lastTimeRef.current = performance.now()
    rafRef.current = requestAnimationFrame(loop)

    return () => {
      cancelAnimationFrame(rafRef.current)
      detachKeys()
    }
  }, [startLevel, onVictory])

  // Touch button handlers
  const btn = (side: keyof TouchInput, down: boolean) => () => {
    if (side === 'jump' && down && !touchRef.current.jump) {
      touchRef.current.jumpJustPressed = true
    }
    touchRef.current[side] = down
  }

  const btnStyle = (color: string): React.CSSProperties => ({
    width: 64,
    height: 64,
    borderRadius: '50%',
    border: 'none',
    backgroundColor: color,
    color: '#ffffff',
    fontSize: 22,
    fontWeight: 700,
    cursor: 'pointer',
    userSelect: 'none',
    WebkitUserSelect: 'none',
    touchAction: 'none',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  })

  return (
    <div style={{ position: 'relative', width: GAME_WIDTH, height: GAME_HEIGHT + 100, backgroundColor: '#101827' }}>
      {/* Game canvas */}
      <canvas
        ref={canvasRef}
        width={GAME_WIDTH}
        height={GAME_HEIGHT}
        style={{ display: 'block' }}
        onClick={handleCanvasClick}
      />

      {/* Touch controls row */}
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: 100,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 24px',
          backgroundColor: 'rgba(0,0,0,0.4)',
        }}
      >
        {/* D-pad left+right */}
        <div style={{ display: 'flex', gap: 12 }}>
          <button
            style={btnStyle('rgba(255,255,255,0.18)')}
            onPointerDown={btn('left', true)}
            onPointerUp={btn('left', false)}
            onPointerLeave={btn('left', false)}
          >
            ←
          </button>
          <button
            style={btnStyle('rgba(255,255,255,0.18)')}
            onPointerDown={btn('right', true)}
            onPointerUp={btn('right', false)}
            onPointerLeave={btn('right', false)}
          >
            →
          </button>
        </div>

        {/* Back to menu */}
        <button
          style={{ ...btnStyle('rgba(255,255,255,0.1)'), width: 48, height: 48, fontSize: 14 }}
          onClick={onMenu}
        >
          ✕
        </button>

        {/* Jump */}
        <button
          style={btnStyle('#E63946')}
          onPointerDown={btn('jump', true)}
          onPointerUp={btn('jump', false)}
          onPointerLeave={btn('jump', false)}
        >
          ↑
        </button>
      </div>
    </div>
  )
}
```

- [ ] **Step 2: Commit**

```bash
cd /Users/Sara/zeynos-app
git add src/game-v2/index.tsx
git commit -m "feat(game-v2): add React canvas component with touch controls"
```

---

### Task 11: Update GamePage.tsx to use GameV2

**Files:**
- Modify: `src/pages/GamePage.tsx`

- [ ] **Step 1: Replace GameCanvas import with GameV2 in GamePage.tsx**

In `GamePage.tsx`, the `if (showGame)` block currently renders `GameCanvas`. Replace the entire `if (showGame)` return block with:

```typescript
if (showGame) {
  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 100,
        backgroundColor: '#101827',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
      }}
    >
      {/* Back bar */}
      <div
        style={{
          width: '100%',
          height: 52,
          display: 'flex',
          alignItems: 'center',
          gap: 12,
          padding: '0 16px',
          background: 'rgba(16,24,39,0.95)',
          borderBottom: '1px solid rgba(255,255,255,0.1)',
          flexShrink: 0,
        }}
      >
        <button
          onClick={() => setShowGame(false)}
          style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#e5e2e1', display: 'flex', alignItems: 'center' }}
        >
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <span style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 700, fontSize: 14, color: '#ffb3b1', letterSpacing: '0.12em', textTransform: 'uppercase' }}>
          KEBAB KONGEN
        </span>
      </div>

      {/* Game scaled to fit screen width */}
      <div style={{ flex: 1, display: 'flex', alignItems: 'flex-start', justifyContent: 'center', overflow: 'hidden' }}>
        <div
          style={{
            transform: `scale(${Math.min(window.innerWidth / 390, 1)})`,
            transformOrigin: 'top center',
          }}
        >
          <GameV2
            onVictory={() => { addStamp(); setShowGame(false) }}
            onMenu={() => setShowGame(false)}
          />
        </div>
      </div>
    </div>
  )
}
```

Also update the imports at the top of `GamePage.tsx`:
- Remove: `import GameCanvas from '../game/GameCanvas'`
- Remove: `import TouchControls from '../game/ui/TouchControls'`
- Remove: `import { GAME_WIDTH, GAME_HEIGHT } from '../game/constants'`
- Remove: `const [gameScale, setGameScale] = useState(1)` and its `useEffect`
- Add: `import GameV2 from '../game-v2'`
- Add `addStamp` to the destructured `useStore()` call

The imports section should become:
```typescript
import { useState } from 'react'
import TopBar from '../components/TopBar'
import { useStore } from '../store'
import { leaderboard } from '../data/leaderboard'
import GameV2 from '../game-v2'
```

And the store destructure:
```typescript
const { user, addStamp } = useStore()
```

- [ ] **Step 2: Run TypeScript check**

```bash
cd /Users/Sara/zeynos-app
npx tsc --noEmit
```

Fix any type errors before proceeding.

- [ ] **Step 3: Start dev server and verify game loads**

```bash
cd /Users/Sara/zeynos-app
npm run dev
```

Open in browser at the game page. Click "Spil nu". Verify:
- Canvas renders (not blank)
- Keyboard arrows move player
- Player falls with gravity
- Platform collision works
- Level 1 background visible
- Touch buttons visible (portrait test)

- [ ] **Step 4: Commit**

```bash
cd /Users/Sara/zeynos-app
git add src/pages/GamePage.tsx
git commit -m "feat: wire GameV2 into GamePage with stamp reward on victory"
```

---

### Task 12: Delete old game code

**Files:**
- Delete: `src/game/` (entire directory)
- Delete: `src/ui/` if it only contained game UI

Only run this step after Task 11 is confirmed working.

- [ ] **Step 1: Verify old game imports are gone**

```bash
grep -r "from.*game/" /Users/Sara/zeynos-app/src/ --include="*.ts" --include="*.tsx" | grep -v game-v2
```

Expected: No output. If there are remaining imports, fix them before deleting.

- [ ] **Step 2: Delete old game directory**

```bash
rm -rf /Users/Sara/zeynos-app/src/game
```

- [ ] **Step 3: Run TypeScript check**

```bash
cd /Users/Sara/zeynos-app
npx tsc --noEmit
```

Expected: No errors.

- [ ] **Step 4: Commit**

```bash
cd /Users/Sara/zeynos-app
git add -A
git commit -m "chore: remove old TypeScript game code (replaced by game-v2)"
```

---

## Self-Review

**Spec coverage check:**
- Portrait 390×540 canvas: covered in physics.ts constants and index.tsx
- Touch controls: covered in index.tsx with pointer events
- 3 levels: covered in levels.ts
- Ny spil PNGs: covered in sprites.ts preloadAll + drawImage helpers
- Victory → stamp: covered in GamePage.tsx `onVictory={() => { addStamp(); setShowGame(false) }}`
- Old code deletion: covered in Task 12

**Placeholder scan:** No TBD, TODO, or "similar to" references found.

**Type consistency:**
- `PowerupType`, `EnemyType`, `AnimState`, `GameStatus` defined in types.ts, used consistently
- `createGameData` → `GameData` → `updateGame(data, input, dt)` → `renderFrame(ctx, data)` — all match
- `spawnEnemies(levelData)` returns `Enemy[]` — used in createGameData correctly
- `hurtPlayer(player)` called from enemies.ts — imported from player.ts correctly
- `overlaps(a, b)` called from player.ts and enemies.ts — both import from physics.ts

**Gap found:** `player.ts` uses `AIR_RATIO` constant defined inline (line `const AIR_RATIO = 0.6`). This is a local constant, not from physics.ts — fine, it's intentional (not exported).

**Gap found:** `vite.config.ts` may not exist yet (only `vite.config.js` or similar). Task 1 Step 3 handles both cases by reading the file first.
