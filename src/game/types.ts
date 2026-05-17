export type GameState = 'start' | 'story' | 'playing' | 'paused' | 'levelComplete' | 'gameOver' | 'victory';
export type PlayerAnimState = 'idle' | 'run' | 'jump' | 'hurt' | 'dead' | 'goalSlide';
export type PowerupType = 'none' | 'shield' | 'chili' | 'mega' | 'ayran' | 'star';
export type EnemyType = 'coldFries' | 'badReview' | 'dressingThief' | 'chiliDemon' | 'pizzaScooter' | 'boss';
export type CollectibleType = 'review' | 'coin' | 'secretSauce';
export type PowerupItemType = 'shield' | 'chili' | 'mega' | 'ayran' | 'star';
export type LevelId = 1 | 2 | 3;
export type LevelTheme = 'street' | 'kitchen' | 'night';

export interface Player {
  x: number;
  y: number;
  width: number;
  height: number;
  vx: number;
  vy: number;
  lives: number;
  score: number;
  coins: number;
  reviewsCollected: number;
  powerup: PowerupType;
  powerupTimer: number;
  invincibilityTimer: number;
  animState: PlayerAnimState;
  facingRight: boolean;
  onGround: boolean;
  animFrame: number;
  animTimer: number;
  dead: boolean;
  comboCount: number;
  comboTimer: number;
  baseWidth: number;
  baseHeight: number;
}

export interface Enemy {
  id: number;
  type: EnemyType;
  x: number;
  y: number;
  width: number;
  height: number;
  vx: number;
  vy: number;
  hp: number;
  maxHp: number;
  alive: boolean;
  direction: 1 | -1;
  animFrame: number;
  animTimer: number;
  patrolLeft: number;
  patrolRight: number;
  shootTimer: number;
  jumpTimer: number;
  onGround: boolean;
}

export interface Collectible {
  id: number;
  type: CollectibleType;
  x: number;
  y: number;
  width: number;
  height: number;
  collected: boolean;
  animFrame: number;
  animTimer: number;
}

export interface PowerupItem {
  id: number;
  type: PowerupItemType;
  x: number;
  y: number;
  width: number;
  height: number;
  collected: boolean;
  emerging: boolean;
  emergeY: number;
  targetY: number;
}

export interface QuestionBlock {
  id: number;
  x: number;
  y: number;
  width: number;
  height: number;
  used: boolean;
  bumpTimer: number;
  reward: PowerupItemType | 'coin' | 'coins3';
}

export interface Platform {
  x: number;
  y: number;
  width: number;
  height: number;
  type: 'ground' | 'platform' | 'hazard';
  moveStartX?: number;
  moveEndX?: number;
  moveSpeed?: number;
  movePhase?: number;
  moveStartY?: number;
  moveEndY?: number;
  moveAxisY?: boolean;
}

export interface GoalFlag {
  x: number;
  poleTopY: number;
  poleBottomY: number;
  flagY: number;
  reached: boolean;
  animTimer: number;
  playerAtPole: boolean;
}

export interface Projectile {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  width: number;
  height: number;
  fromEnemy: boolean;
  alive: boolean;
}

export interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  color: string;
  size: number;
}

export interface FloatingText {
  id: number;
  x: number;
  y: number;
  text: string;
  color: string;
  life: number;
  maxLife: number;
}

export interface Camera {
  x: number;
  y: number;
}

export interface InputState {
  left: boolean;
  right: boolean;
  jump: boolean;
  jumpJustPressed: boolean;
  pause: boolean;
  pauseJustPressed: boolean;
  enter: boolean;
  enterJustPressed: boolean;
}

export interface RainDrop {
  x: number;
  y: number;
  speed: number;
  length: number;
}

export interface EnemySpawn {
  type: EnemyType;
  x: number;
  y: number;
  patrolLeft: number;
  patrolRight: number;
}

export interface CollectibleSpawn {
  type: CollectibleType;
  x: number;
  y: number;
}

export interface PowerupSpawn {
  type: PowerupItemType;
  x: number;
  y: number;
}

export interface QuestionBlockSpawn {
  x: number;
  y: number;
  reward: PowerupItemType | 'coin' | 'coins3';
}

export interface LevelData {
  id: LevelId;
  name: string;
  width: number;
  platforms: Platform[];
  enemySpawns: EnemySpawn[];
  collectibleSpawns: CollectibleSpawn[];
  powerupSpawns: PowerupSpawn[];
  questionBlockSpawns: QuestionBlockSpawn[];
  goalX: number;
  theme: LevelTheme;
  hasRain: boolean;
  storyIntro: string;
  storyOutro: string;
}

export interface GameData {
  state: GameState;
  currentLevel: LevelId;
  player: Player;
  enemies: Enemy[];
  collectibles: Collectible[];
  powerupItems: PowerupItem[];
  questionBlocks: QuestionBlock[];
  projectiles: Projectile[];
  particles: Particle[];
  floatingTexts: FloatingText[];
  goalFlag: GoalFlag;
  camera: Camera;
  platforms: Platform[];
  levelWidth: number;
  goalX: number;
  theme: LevelTheme;
  levelName: string;
  screenShake: number;
  rain: RainDrop[];
  timeElapsed: number;
  levelStartTime: number;
  highscore: number;
  hasRain: boolean;
  nextId: number;
  storyPhase: number;
  totalCoins: number;
}
