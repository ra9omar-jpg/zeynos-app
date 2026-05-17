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
