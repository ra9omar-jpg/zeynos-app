export const GAME_WIDTH = 960;
export const GAME_HEIGHT = 540;

// Physics - Mario feel
export const GRAVITY = 0.52;
export const JUMP_STRENGTH = -13.5;
export const MOVE_SPEED = 5.0;
export const CHILI_SPEED_MULT = 1.8;
export const MEGA_SCALE = 1.6;

// Coyote time (frames after walking off a ledge where jump still works)
export const COYOTE_FRAMES = 8;

// Jump buffer (frames a jump input can be pre-registered before landing)
export const JUMP_BUFFER_FRAMES = 10;

// Max fall speed
export const MAX_FALL_SPEED = 16;

// Camera
export const CAMERA_LEAD_RATIO = 0.35;
export const CAMERA_SMOOTH = 0.12; // lerp factor (higher = snappier)
export const SCREEN_SHAKE_DECAY = 0.85;

// Stomp bounce strength
export const STOMP_BOUNCE = -9;

// Player acceleration factors
export const GROUND_ACCEL = 0.85;
export const AIR_ACCEL = 0.45;
export const GROUND_FRICTION = 0.72;
export const AIR_FRICTION = 0.94;

// Screen flash decay
export const FLASH_DECAY = 0.72;

export const MAX_LIVES = 5;
export const INVINCIBILITY_FRAMES = 150;
export const CHILI_DURATION = 600;
export const MEGA_DURATION = 480;

export const PLAYER_WIDTH = 26;
export const PLAYER_HEIGHT = 42;
export const PLAYER_START_X = 80;
export const PLAYER_START_Y = 400;

export const GROUND_Y = 460;
export const GROUND_HEIGHT = 80;

// Enemy speeds
export const ENEMY_SPEED_SLOW = 1.5;    // coldFries
export const ENEMY_SPEED_MEDIUM = 2.0;  // chiliDemon, boss
export const ENEMY_SPEED_FAST = 2.8;    // dressingThief
export const ENEMY_SPEED_SCOOTER = 5.5; // pizzaScooter
export const ENEMY_SPEED_BOSS_PHASE2 = 3.5;

// Projectile speed
export const PROJECTILE_SPEED = 4.5;
export const BOSS_PROJECTILE_SPEED = 5.5;

// Score
export const SCORE_COIN = 10;
export const SCORE_REVIEW = 100;
export const SCORE_ENEMY = 50;
export const SCORE_BOSS = 500;
export const SCORE_STOMP_BONUS = 25; // bonus for stomp

// Powerup durations in seconds (divide by 60 for frames)
export const AYRAN_HEAL_AMOUNT = 1; // +1 life

// Boss
export const BOSS_HP = 12;
export const BOSS_WIDTH = 160;
export const BOSS_HEIGHT = 200;
export const BOSS_PHASE2_HP = 6; // HP threshold for phase 2
export const BOSS_PHASE3_HP = 3; // rage phase
export const BOSS_SHOOT_INTERVAL_P1 = 120;
export const BOSS_SHOOT_INTERVAL_P2 = 60;
export const BOSS_JUMP_INTERVAL_P1 = 240;
export const BOSS_JUMP_INTERVAL_P2 = 120;

export const HUD_HEIGHT = 44;

export const FPS = 60;
export const FRAME_TIME = 1000 / FPS;

// Rain visual
export const RAIN_DROPS = 100;
export const RAIN_ALPHA = 0.5;

export const C = {
  darkNavy: '#101827',
  nightBlue: '#172554',
  kebabOrange: '#f97316',
  chiliRed: '#dc2626',
  garlicWhite: '#f8fafc',
  saladGreen: '#22c55e',
  sauceYellow: '#facc15',
  asphalt: '#1f2937',
  neonPink: '#ec4899',
  neonBlue: '#38bdf8',
  brown: '#92400e',
  gold: '#fbbf24',
  purple: '#7c3aed',
  gray: '#6b7280',
  lightGray: '#d1d5db',
  white: '#ffffff',
  black: '#000000',
  streetGray: '#374151',
  brickRed: '#991b1b',
  windowBlue: '#1d4ed8',
  skinTone: '#d97706',
  beige: '#fef3c7',
} as const;
