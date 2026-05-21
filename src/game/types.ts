export const GAME_WIDTH = 360
export const GAME_HEIGHT = 560

export type AnimState = 'idle' | 'run' | 'jump' | 'dead'
export type Powerup = 'none' | 'chili' | 'garlic' | 'mega'
export type EnemyType = 'onion' | 'sauce' | 'fire' | 'envelope' | 'fries' | 'scooter'
export type GameStatus = 'playing' | 'gameOver' | 'levelComplete' | 'victory' | 'paused'

export interface Rect {
  x: number
  y: number
  w: number
  h: number
}

export interface Player extends Rect {
  vx: number
  vy: number
  onGround: boolean
  animState: AnimState
  powerup: Powerup
  powerupTimer: number
  lives: number
  invincibleTimer: number
  animTimer: number
  facingLeft: boolean
  coyoteTime: number      // seconds remaining to jump after leaving ground
  jumpBuffer: number      // seconds remaining to trigger buffered jump on landing
}

export interface Enemy extends Rect {
  type: EnemyType
  vx: number
  vy: number
  onGround: boolean
  alive: boolean
  animState: 'idle' | 'run' | 'jump'
  animTimer: number
  facingLeft: boolean
  patrolDir: 1 | -1
}

export interface PowerupItem extends Rect {
  type: Exclude<Powerup, 'none'>
  collected: boolean
}

export interface Coin extends Rect {
  collected: boolean
}

export interface Platform extends Rect {}

export interface Particle {
  x: number
  y: number
  vx: number
  vy: number
  life: number    // seconds remaining
  maxLife: number
  color: string
  size: number
}

export interface Fireball {
  x: number
  y: number
  vx: number
  vy: number
  life: number    // seconds remaining
}

export interface FloatingText {
  x: number
  y: number
  vy: number       // moves upward (negative)
  text: string
  life: number
  maxLife: number
  color: string
}

export interface QuestionBox extends Rect {
  state: 'active' | 'hit'
  powerupType: Exclude<Powerup, 'none'>
  bounceOffset: number  // for hit bounce animation, starts at -8, eases to 0
}

export interface LevelData {
  width: number
  bgIndex: 1 | 2 | 3
  platforms: Platform[]
  enemyDefs: { type: EnemyType; x: number; y: number }[]
  powerupDefs: { type: Exclude<Powerup, 'none'>; x: number; y: number }[]
  coinDefs: { x: number; y: number }[]
  questionBoxDefs: { type: Exclude<Powerup, 'none'>; x: number; y: number }[]
  goalX: number
  warpPipes: WarpPipe[]
}

export interface GameData {
  status: GameStatus
  levelIndex: number
  levelData: LevelData
  player: Player
  enemies: Enemy[]
  powerups: PowerupItem[]
  coins: Coin[]
  particles: Particle[]
  questionBoxes: QuestionBox[]
  camera: number
  frameCount: number
  score: number
  deathTimer: number
  checkpointX: number
  warpPipes: WarpPipe[]
  pipeHoldTimer: number
  fireballs: Fireball[]
  floatingTexts: FloatingText[]
  screenShakeTimer: number
  fireCooldown: number
}

export interface WarpPipe extends Rect {
  targetLevel: number  // which level to warp to
}

export interface InputState {
  left: boolean
  right: boolean
  jump: boolean
  jumpConsumed: boolean
  jumpJustPressed: boolean  // true for exactly 1 frame when jump transitions false→true
  down: boolean
  fire: boolean
}
