import type { LevelData } from './types'
import { GROUND_Y, GAME_HEIGHT } from './physics'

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
    { type: 'onion',  x: 500,  y: GROUND_Y - 48, patrolLeft: 420,  patrolRight: 700  },
    { type: 'fries',  x: 900,  y: GROUND_Y - 48, patrolLeft: 820,  patrolRight: 1100 },
    { type: 'onion',  x: 1300, y: GROUND_Y - 48, patrolLeft: 1200, patrolRight: 1500 },
    { type: 'sauce',  x: 1800, y: GROUND_Y - 48, patrolLeft: 1700, patrolRight: 2000 },
    { type: 'onion',  x: 2400, y: GROUND_Y - 48, patrolLeft: 2300, patrolRight: 2600 },
  ],
  powerupSpawns: [
    { type: 'chili',  x: 420,  y: 300 },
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
    { type: 'onion',   x: 450,  y: GROUND_Y - 48, patrolLeft: 370,  patrolRight: 600  },
    { type: 'sauce',   x: 700,  y: GROUND_Y - 48, patrolLeft: 620,  patrolRight: 900  },
    { type: 'fries',   x: 1100, y: GROUND_Y - 48, patrolLeft: 1000, patrolRight: 1300 },
    { type: 'onion',   x: 1600, y: GROUND_Y - 48, patrolLeft: 1520, patrolRight: 1800 },
    { type: 'scooter', x: 2200, y: GROUND_Y - 48, patrolLeft: 2100, patrolRight: 2600 },
    { type: 'fries',   x: 2900, y: GROUND_Y - 48, patrolLeft: 2820, patrolRight: 3100 },
    { type: 'sauce',   x: 3300, y: GROUND_Y - 48, patrolLeft: 3200, patrolRight: 3500 },
  ],
  powerupSpawns: [
    { type: 'chili',  x: 370,  y: 280 },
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
    { type: 'scooter', x: 400,  y: GROUND_Y - 48, patrolLeft: 320,  patrolRight: 700  },
    { type: 'sauce',   x: 700,  y: GROUND_Y - 48, patrolLeft: 620,  patrolRight: 900  },
    { type: 'fries',   x: 1000, y: GROUND_Y - 48, patrolLeft: 920,  patrolRight: 1200 },
    { type: 'scooter', x: 1500, y: GROUND_Y - 48, patrolLeft: 1420, patrolRight: 1800 },
    { type: 'onion',   x: 1900, y: GROUND_Y - 48, patrolLeft: 1820, patrolRight: 2100 },
    { type: 'scooter', x: 2500, y: GROUND_Y - 48, patrolLeft: 2400, patrolRight: 2900 },
    { type: 'fries',   x: 3000, y: GROUND_Y - 48, patrolLeft: 2920, patrolRight: 3200 },
    { type: 'sauce',   x: 3400, y: GROUND_Y - 48, patrolLeft: 3320, patrolRight: 3700 },
    { type: 'scooter', x: 3900, y: GROUND_Y - 48, patrolLeft: 3800, patrolRight: 4100 },
  ],
  powerupSpawns: [
    { type: 'chili',  x: 570,  y: 240 },
    { type: 'garlic', x: 1720, y: 220 },
    { type: 'mega',   x: 3320, y: 270 },
  ],
  goalX: 4250,
}

export const LEVELS: LevelData[] = [LEVEL_1, LEVEL_2, LEVEL_3]

export function getLevel(index: number): LevelData {
  return LEVELS[index] ?? LEVELS[0]
}
