import type {
  LevelId,
  LevelData,
  Platform,
  EnemySpawn,
  CollectibleSpawn,
  PowerupSpawn,
  QuestionBlockSpawn,
} from './types';

// ---------------------------------------------------------------------------
// Level 1 — Herlev Hovedgade (street theme, width: 5000)
//
// GROUND_Y = 460  (top of ground tiles)
// Low platforms  : y 380-420
// Medium platforms: y 280-360
// High platforms : y 160-260
// Hidden secret  : y 160
//
// Sections:
//   S1  x   0-1200  Tutorial — broad ground, no gaps, gentle intro
//   S2  x 1200-2500  First Challenge — 2 gaps (80px), coin arcs over them
//   S3  x 2500-3800  Escalation — 3 gaps (100px), 3 vertical levels, secret
//   S4  x 3800-4800  Final Run — frequent gaps, tight platforms, all enemies
// ---------------------------------------------------------------------------

const level1Platforms: Platform[] = [
  // ---- Ground segments -------------------------------------------------------
  // S1: wide unbroken ground (tutorial comfort zone)
  { x: 0,    y: 460, width: 1200, height: 80, type: 'ground' },

  // S2: two 80px holes at x=1330 and x=1820
  { x: 1200, y: 460, width: 130,  height: 80, type: 'ground' },  // ends at 1330
  { x: 1410, y: 460, width: 410,  height: 80, type: 'ground' },  // 1410-1820
  { x: 1900, y: 460, width: 600,  height: 80, type: 'ground' },  // 1900-2500

  // S3: three 100px holes at x=2620, x=3000, x=3420
  { x: 2500, y: 460, width: 120,  height: 80, type: 'ground' },  // 2500-2620
  { x: 2720, y: 460, width: 280,  height: 80, type: 'ground' },  // 2720-3000
  { x: 3100, y: 460, width: 320,  height: 80, type: 'ground' },  // 3100-3420
  { x: 3520, y: 460, width: 280,  height: 80, type: 'ground' },  // 3520-3800

  // S4: gaps at x=3920, 4120, 4360, 4580 (all ~80px)
  { x: 3800, y: 460, width: 120,  height: 80, type: 'ground' },  // 3800-3920
  { x: 4000, y: 460, width: 120,  height: 80, type: 'ground' },  // 4000-4120
  { x: 4200, y: 460, width: 160,  height: 80, type: 'ground' },  // 4200-4360
  { x: 4440, y: 460, width: 140,  height: 80, type: 'ground' },  // 4440-4580
  { x: 4660, y: 460, width: 340,  height: 80, type: 'ground' },  // 4660-5000

  // ---- S1 Tutorial platforms (y 380-420, wide + easy) -----------------------
  { x: 300,  y: 410, width: 200, height: 16, type: 'platform' }, // step up
  { x: 700,  y: 390, width: 180, height: 16, type: 'platform' }, // higher step

  // ---- S2 Gap-bridge platforms -----------------------------------------------
  // Bridge over hole at 1330: platform sits right over it
  { x: 1290, y: 390, width: 160, height: 16, type: 'platform' }, // over gap 1330

  // Mid-section vertical layering
  { x: 1460, y: 350, width: 160, height: 16, type: 'platform' }, // medium
  { x: 1680, y: 310, width: 140, height: 16, type: 'platform' }, // medium-high

  // Bridge over hole at 1820
  { x: 1810, y: 390, width: 160, height: 16, type: 'platform' }, // over gap 1820

  { x: 2000, y: 350, width: 160, height: 16, type: 'platform' },
  { x: 2220, y: 310, width: 140, height: 16, type: 'platform' },
  { x: 2400, y: 350, width: 120, height: 16, type: 'platform' },

  // ---- S3 Three-level platforming --------------------------------------------
  // Bridge over hole at 2620
  { x: 2580, y: 390, width: 180, height: 16, type: 'platform' }, // over gap 2620

  // Level 2 (medium)
  { x: 2730, y: 340, width: 160, height: 16, type: 'platform' },
  { x: 2950, y: 300, width: 160, height: 16, type: 'platform' },

  // Bridge over hole at 3000
  { x: 2960, y: 390, width: 180, height: 16, type: 'platform' }, // over gap 3000

  // Level 3 (high)
  { x: 3110, y: 250, width: 180, height: 16, type: 'platform' },
  { x: 3340, y: 220, width: 160, height: 16, type: 'platform' },

  // Hidden secret: very high, off normal path
  { x: 3100, y: 160, width: 140, height: 16, type: 'platform' }, // secret

  // Bridge over hole at 3420
  { x: 3380, y: 390, width: 180, height: 16, type: 'platform' }, // over gap 3420

  { x: 3560, y: 310, width: 150, height: 16, type: 'platform' },
  { x: 3730, y: 260, width: 140, height: 16, type: 'platform' },

  // ---- S4 Final Run platforms (smaller, precise hops) -----------------------
  // Each gap bridged by a small platform; punishes hesitation
  { x: 3900, y: 390, width: 120, height: 16, type: 'platform' }, // over gap 3920
  { x: 4040, y: 360, width: 100, height: 16, type: 'platform' }, // over gap 4120
  { x: 4200, y: 330, width: 100, height: 16, type: 'platform' },
  { x: 4330, y: 390, width: 120, height: 16, type: 'platform' }, // over gap 4360
  { x: 4480, y: 350, width: 100, height: 16, type: 'platform' }, // over gap 4580
  { x: 4620, y: 310, width: 100, height: 16, type: 'platform' },

  // ---- S3 Bevægende platforme (sektion 3) ------------------------------------
  {
    x: 2800, y: 320, width: 100, height: 16,
    type: 'platform',
    moveStartX: 2800, moveEndX: 3100, moveSpeed: 1.5, movePhase: 0,
  },
  {
    x: 3400, y: 280, width: 80, height: 16,
    type: 'platform',
    moveStartX: 3400, moveEndX: 3600, moveSpeed: 2, movePhase: Math.PI,
  },
];

const level1Enemies: EnemySpawn[] = [
  // --- S1: 2 slow coldFries, obvious patrol, no enemies before x=350 ---
  { type: 'coldFries', x: 500,  y: 416, patrolLeft: 380,  patrolRight: 620  },
  { type: 'coldFries', x: 900,  y: 416, patrolLeft: 780,  patrolRight: 1020 },

  // --- S2: 3 coldFries + 2 badReview ---
  { type: 'coldFries', x: 1500, y: 416, patrolLeft: 1410, patrolRight: 1620 },
  { type: 'coldFries', x: 1950, y: 416, patrolLeft: 1900, patrolRight: 2080 },
  { type: 'coldFries', x: 2250, y: 416, patrolLeft: 2130, patrolRight: 2380 },
  { type: 'badReview', x: 1680, y: 285, patrolLeft: 1560, patrolRight: 1800 },
  { type: 'badReview', x: 2300, y: 265, patrolLeft: 2180, patrolRight: 2400 },

  // --- S3: 2 coldFries + 2 badReview + 2 dressingThief ---
  { type: 'coldFries',    x: 2780, y: 416, patrolLeft: 2720, patrolRight: 2940 },
  { type: 'coldFries',    x: 3200, y: 416, patrolLeft: 3100, patrolRight: 3380 },
  { type: 'badReview',    x: 3000, y: 260, patrolLeft: 2880, patrolRight: 3120 },
  { type: 'badReview',    x: 3560, y: 280, patrolLeft: 3440, patrolRight: 3680 },
  { type: 'dressingThief', x: 2780, y: 320, patrolLeft: 2700, patrolRight: 2860 },
  { type: 'dressingThief', x: 3200, y: 230, patrolLeft: 3110, patrolRight: 3320 },

  // --- S4: 1 coldFries + 1 badReview + 1 dressingThief ---
  { type: 'coldFries',    x: 4080, y: 416, patrolLeft: 4000, patrolRight: 4180 },
  { type: 'badReview',    x: 4350, y: 310, patrolLeft: 4230, patrolRight: 4470 },
  { type: 'dressingThief', x: 4660, y: 416, patrolLeft: 4580, patrolRight: 4780 },
];

const level1Collectibles: CollectibleSpawn[] = [
  // ---- S1: 3 coins on ground, 5 on first platform (trail invites jump) ------
  { type: 'coin', x: 200, y: 432 },
  { type: 'coin', x: 280, y: 432 },
  { type: 'coin', x: 360, y: 432 },
  // 5 coins on low platform at x=300-500 (y=410 top → collectible at y=392)
  { type: 'coin', x: 340, y: 392 },
  { type: 'coin', x: 380, y: 392 },
  { type: 'coin', x: 420, y: 392 },
  { type: 'coin', x: 460, y: 392 },
  { type: 'coin', x: 500, y: 392 },

  // ---- S2: coin arcs over gaps (5 coins in arc over each hole) --------------
  // Arc over gap at x=1330 (width 80): peak at x=1370
  { type: 'coin', x: 1320, y: 360 },
  { type: 'coin', x: 1340, y: 345 },
  { type: 'coin', x: 1360, y: 340 },
  { type: 'coin', x: 1380, y: 345 },
  { type: 'coin', x: 1400, y: 360 },

  // Arc over gap at x=1820 (width 80): peak at x=1860
  { type: 'coin', x: 1820, y: 360 },
  { type: 'coin', x: 1840, y: 345 },
  { type: 'coin', x: 1860, y: 340 },
  { type: 'coin', x: 1880, y: 345 },
  { type: 'coin', x: 1900, y: 360 },

  // ---- S3: coin trails pointing up to platforms + arc over 3rd gap ----------
  // Row pointing up to medium platform at x=2730, y=340
  { type: 'coin', x: 2680, y: 432 },
  { type: 'coin', x: 2700, y: 410 },
  { type: 'coin', x: 2720, y: 390 },
  { type: 'coin', x: 2740, y: 365 },
  { type: 'coin', x: 2760, y: 340 },

  // Arc over gap at x=3000 (width 100)
  { type: 'coin', x: 2990, y: 355 },
  { type: 'coin', x: 3010, y: 338 },
  { type: 'coin', x: 3030, y: 330 },
  { type: 'coin', x: 3050, y: 338 },
  { type: 'coin', x: 3070, y: 355 },

  // 5 secret coins on the hidden platform (x=3100, y=160)
  { type: 'review', x: 3115, y: 142 },
  { type: 'review', x: 3150, y: 142 },
  { type: 'review', x: 3185, y: 142 },
  { type: 'review', x: 3220, y: 142 },

  // ---- S4: coins leading through the gauntlet -------------------------------
  { type: 'coin', x: 3900, y: 372 }, // on bridge platform
  { type: 'coin', x: 4040, y: 342 }, // on bridge platform
  { type: 'coin', x: 4330, y: 372 }, // on bridge platform
  { type: 'coin', x: 4480, y: 332 }, // on bridge platform
  { type: 'coin', x: 4700, y: 432 }, // on final ground, near goal

  // ---- Review stars: challenge placements ------------------------------------
  { type: 'review', x: 710,  y: 372 }, // on S1 high platform
  { type: 'review', x: 1290, y: 372 }, // on gap-bridge platform
  { type: 'review', x: 1810, y: 372 }, // on gap-bridge platform
  { type: 'review', x: 2580, y: 372 }, // on S3 gap-bridge
  { type: 'review', x: 2960, y: 372 }, // on gap-bridge
  { type: 'review', x: 3340, y: 202 }, // high platform
  { type: 'review', x: 3730, y: 242 }, // high platform
  { type: 'review', x: 4800, y: 432 }, // near goal
];

const level1Powerups: PowerupSpawn[] = [
  { type: 'shield', x: 400,  y: 430 }, // early safety net in S1
  { type: 'shield', x: 2200, y: 430 }, // before S3 escalation
  { type: 'ayran',  x: 3100, y: 430 }, // mid S3, refill
];

const level1QuestionBlocks: QuestionBlockSpawn[] = [
  { x: 350,  y: 380, reward: 'coin'   }, // tidlig tutorial
  { x: 420,  y: 380, reward: 'coin'   },
  { x: 550,  y: 340, reward: 'shield' }, // powerup blok
  { x: 800,  y: 360, reward: 'coins3' },
  { x: 1400, y: 330, reward: 'coin'   },
  { x: 1800, y: 290, reward: 'chili'  }, // powerup
  { x: 2500, y: 310, reward: 'coins3' },
  { x: 3200, y: 280, reward: 'mega'   }, // powerup
  { x: 3800, y: 320, reward: 'coin'   },
  { x: 4200, y: 300, reward: 'star'   }, // stjerne powerup
];

// ---------------------------------------------------------------------------
// Level 2 — Kebabkøkkenet (kitchen theme, width: 5600)
//
// Platform types:
//   'ground'   = metalgulv
//   'platform' = metalborde / rullebånd
//   'hazard'   = brændende grillplader
//
// Sections:
//   S1  x    0-1400  Køkken-intro, metalborde, ingen huller
//   S2  x 1400-2800  Hazard intro, 2 huller med hazard-platforme over
//   S3  x 2800-4200  Rullebånd-sektion, Secret Sauce, mega powerup
//   S4  x 4200-5400  Grillmaster — 3 hazard platforme, tætte fjender
// ---------------------------------------------------------------------------

const level2Platforms: Platform[] = [
  // ---- Ground segments -------------------------------------------------------
  // S1: no holes
  { x: 0,    y: 460, width: 1400, height: 80, type: 'ground' },

  // S2: holes at x=1520 (80px) and x=2020 (80px)
  { x: 1400, y: 460, width: 120,  height: 80, type: 'ground' }, // 1400-1520
  { x: 1600, y: 460, width: 420,  height: 80, type: 'ground' }, // 1600-2020
  { x: 2100, y: 460, width: 700,  height: 80, type: 'ground' }, // 2100-2800

  // S3: holes at x=2960 (80px) and x=3540 (80px)
  { x: 2800, y: 460, width: 160,  height: 80, type: 'ground' }, // 2800-2960
  { x: 3040, y: 460, width: 500,  height: 80, type: 'ground' }, // 3040-3540
  { x: 3620, y: 460, width: 580,  height: 80, type: 'ground' }, // 3620-4200

  // S4: holes at x=4320 (80px), x=4640 (80px), x=4960 (80px)
  { x: 4200, y: 460, width: 120,  height: 80, type: 'ground' }, // 4200-4320
  { x: 4400, y: 460, width: 240,  height: 80, type: 'ground' }, // 4400-4640
  { x: 4720, y: 460, width: 240,  height: 80, type: 'ground' }, // 4720-4960
  { x: 5040, y: 460, width: 560,  height: 80, type: 'ground' }, // 5040-5600

  // ---- S1: Metalborde (low, wide, tutorial) ----------------------------------
  { x: 200,  y: 410, width: 200, height: 14, type: 'platform' },
  { x: 550,  y: 390, width: 180, height: 14, type: 'platform' },
  { x: 900,  y: 410, width: 200, height: 14, type: 'platform' },
  { x: 1180, y: 380, width: 180, height: 14, type: 'platform' },

  // ---- S2: Hazard platforme over huller (springbræt mod sikkerhed) -----------
  // Hazard over hole at 1520 — reachable from ground, leads to platform above
  { x: 1500, y: 420, width: 120, height: 12, type: 'hazard'   }, // over gap 1520
  { x: 1480, y: 350, width: 160, height: 14, type: 'platform' }, // safety above hazard

  // Hazard over hole at 2020
  { x: 2000, y: 420, width: 120, height: 12, type: 'hazard'   }, // over gap 2020
  { x: 1980, y: 340, width: 180, height: 14, type: 'platform' }, // safety above hazard

  // Medium metalborde in S2
  { x: 1660, y: 320, width: 160, height: 14, type: 'platform' },
  { x: 1880, y: 300, width: 160, height: 14, type: 'platform' },
  { x: 2200, y: 340, width: 160, height: 14, type: 'platform' },
  { x: 2440, y: 310, width: 160, height: 14, type: 'platform' },
  { x: 2660, y: 340, width: 140, height: 14, type: 'platform' },

  // ---- S3: Rullebånd-platforme (normal type, visuelt rullebånd) ---------------
  // Bridge over hole at 2960
  { x: 2920, y: 390, width: 160, height: 14, type: 'platform' }, // over gap 2960
  { x: 3060, y: 340, width: 180, height: 14, type: 'platform' }, // rullebånd 1
  { x: 3300, y: 300, width: 200, height: 14, type: 'platform' }, // rullebånd 2
  // Bridge over hole at 3540
  { x: 3500, y: 390, width: 160, height: 14, type: 'platform' }, // over gap 3540
  { x: 3640, y: 330, width: 180, height: 14, type: 'platform' }, // rullebånd 3
  { x: 3880, y: 280, width: 200, height: 14, type: 'platform' }, // rullebånd 4
  // High Secret Sauce platform
  { x: 3780, y: 220, width: 160, height: 14, type: 'platform' }, // Secret Sauce
  { x: 4040, y: 360, width: 140, height: 14, type: 'platform' },

  // ---- S4: Grillmaster section ----------------------------------------------
  // Hazard 1 over gap 4320
  { x: 4300, y: 420, width: 120, height: 12, type: 'hazard'   },
  { x: 4280, y: 350, width: 160, height: 14, type: 'platform' }, // above hazard 1
  // Hazard 2 over gap 4640
  { x: 4620, y: 420, width: 120, height: 12, type: 'hazard'   },
  { x: 4600, y: 340, width: 160, height: 14, type: 'platform' }, // above hazard 2
  // Hazard 3 over gap 4960
  { x: 4940, y: 420, width: 120, height: 12, type: 'hazard'   },
  { x: 4920, y: 330, width: 160, height: 14, type: 'platform' }, // above hazard 3
  { x: 5100, y: 370, width: 140, height: 14, type: 'platform' },
  { x: 5280, y: 330, width: 140, height: 14, type: 'platform' },

  // ---- Bevægende platform (vertikal) i hazard-sektion -----------------------
  {
    x: 2200, y: 350, width: 90, height: 16,
    type: 'platform',
    moveStartY: 350, moveEndY: 250, moveSpeed: 1.5, movePhase: 0, moveAxisY: true,
  },
];

const level2Enemies: EnemySpawn[] = [
  // --- S1: 3 dressingThief + 1 coldFries, no enemies before x=350 ----------
  { type: 'dressingThief', x: 450,  y: 416, patrolLeft: 370,  patrolRight: 540  },
  { type: 'dressingThief', x: 780,  y: 416, patrolLeft: 700,  patrolRight: 860  },
  { type: 'dressingThief', x: 1120, y: 416, patrolLeft: 1040, patrolRight: 1200 },
  { type: 'coldFries',     x: 1270, y: 416, patrolLeft: 1190, patrolRight: 1380 },

  // --- S2: 4 chiliDemon (hopping on tables) ---------------------------------
  { type: 'chiliDemon', x: 1500, y: 336, patrolLeft: 1440, patrolRight: 1560 },
  { type: 'chiliDemon', x: 1700, y: 306, patrolLeft: 1640, patrolRight: 1760 },
  { type: 'chiliDemon', x: 2000, y: 326, patrolLeft: 1940, patrolRight: 2060 },
  { type: 'chiliDemon', x: 2480, y: 296, patrolLeft: 2420, patrolRight: 2540 },

  // --- S3: 3 dressingThief + 2 chiliDemon + 2 coldFries --------------------
  { type: 'dressingThief', x: 3080, y: 326, patrolLeft: 3020, patrolRight: 3140 },
  { type: 'dressingThief', x: 3660, y: 316, patrolLeft: 3600, patrolRight: 3720 },
  { type: 'dressingThief', x: 4060, y: 346, patrolLeft: 3980, patrolRight: 4140 },
  { type: 'chiliDemon',   x: 3340, y: 286, patrolLeft: 3280, patrolRight: 3400 },
  { type: 'chiliDemon',   x: 3900, y: 266, patrolLeft: 3840, patrolRight: 3960 },
  { type: 'coldFries',    x: 2900, y: 416, patrolLeft: 2800, patrolRight: 3020 },
  { type: 'coldFries',    x: 3700, y: 416, patrolLeft: 3620, patrolRight: 3840 },

  // --- S4: 2 badReview + 3 dressingThief + 2 chiliDemon --------------------
  { type: 'badReview',    x: 4400, y: 310, patrolLeft: 4280, patrolRight: 4520 },
  { type: 'badReview',    x: 4750, y: 300, patrolLeft: 4620, patrolRight: 4870 },
  { type: 'dressingThief', x: 4330, y: 336, patrolLeft: 4260, patrolRight: 4400 },
  { type: 'dressingThief', x: 4660, y: 326, patrolLeft: 4590, patrolRight: 4730 },
  { type: 'dressingThief', x: 5140, y: 356, patrolLeft: 5070, patrolRight: 5210 },
  { type: 'chiliDemon',   x: 4970, y: 316, patrolLeft: 4910, patrolRight: 5030 },
  { type: 'chiliDemon',   x: 5300, y: 316, patrolLeft: 5240, patrolRight: 5360 },
];

const level2Collectibles: CollectibleSpawn[] = [
  // ---- S1: 5 coins on ground, 5 on metalborde (trail guides upward) ---------
  { type: 'coin', x: 150,  y: 432 },
  { type: 'coin', x: 260,  y: 432 },
  { type: 'coin', x: 380,  y: 432 },
  // Trail up to first table (x=200, y=410)
  { type: 'coin', x: 240,  y: 392 },
  { type: 'coin', x: 290,  y: 392 },
  { type: 'coin', x: 340,  y: 392 },
  { type: 'coin', x: 590,  y: 372 }, // on second table
  { type: 'coin', x: 680,  y: 372 },
  { type: 'coin', x: 970,  y: 392 }, // on third table
  { type: 'coin', x: 1230, y: 362 }, // on fourth table

  // ---- S2: coin arcs over hazard gaps + trails to safety platforms ----------
  // Arc over hazard at 1520
  { type: 'coin', x: 1510, y: 385 },
  { type: 'coin', x: 1530, y: 368 },
  { type: 'coin', x: 1550, y: 362 },
  { type: 'coin', x: 1570, y: 368 },
  { type: 'coin', x: 1590, y: 385 },

  // Trail up to safety platform above hazard 1 (x=1480, y=350)
  { type: 'coin', x: 1510, y: 332 },
  { type: 'coin', x: 1560, y: 332 },
  { type: 'coin', x: 1610, y: 332 },

  // Arc over hazard at 2020
  { type: 'coin', x: 2010, y: 385 },
  { type: 'coin', x: 2030, y: 368 },
  { type: 'coin', x: 2050, y: 362 },
  { type: 'coin', x: 2070, y: 368 },
  { type: 'coin', x: 2090, y: 385 },

  // ---- S3: coins on rullebånd + trail to Secret Sauce -----------------------
  { type: 'coin', x: 3100, y: 322 }, // rullebånd 1
  { type: 'coin', x: 3160, y: 322 },
  { type: 'coin', x: 3350, y: 282 }, // rullebånd 2
  { type: 'coin', x: 3420, y: 282 },
  // Trail up to Secret Sauce platform (x=3780, y=220)
  { type: 'coin', x: 3760, y: 390 },
  { type: 'coin', x: 3770, y: 360 },
  { type: 'coin', x: 3775, y: 330 },
  { type: 'coin', x: 3780, y: 300 },
  { type: 'coin', x: 3785, y: 260 },
  // The prize
  { type: 'secretSauce', x: 3860, y: 202 },

  // ---- S4: coins around hazard zones (warn + reward) -----------------------
  { type: 'coin', x: 4250, y: 332 }, // above hazard 1 platform
  { type: 'coin', x: 4310, y: 332 },
  { type: 'coin', x: 4570, y: 322 }, // above hazard 2 platform
  { type: 'coin', x: 4630, y: 322 },
  { type: 'coin', x: 4890, y: 312 }, // above hazard 3 platform
  { type: 'coin', x: 4950, y: 312 },

  // ---- Review stars: challenge placements -----------------------------------
  { type: 'review', x: 580,  y: 372 }, // S1 table
  { type: 'review', x: 1210, y: 362 }, // S1 last table
  { type: 'review', x: 1540, y: 332 }, // above S2 hazard 1
  { type: 'review', x: 2010, y: 322 }, // above S2 hazard 2
  { type: 'review', x: 3360, y: 282 }, // S3 rullebånd 2
  { type: 'review', x: 3840, y: 202 }, // Secret Sauce platform
  { type: 'review', x: 4300, y: 332 }, // S4 above hazard 1
  { type: 'review', x: 5300, y: 312 }, // S4 near goal
];

const level2Powerups: PowerupSpawn[] = [
  { type: 'chili',  x: 600,  y: 430 }, // S1: first encounter comfort
  { type: 'mega',   x: 3200, y: 282 }, // S3: on rullebånd 2 platform
  { type: 'shield', x: 4800, y: 430 }, // S4: before final hazard
];

const level2QuestionBlocks: QuestionBlockSpawn[] = [
  { x: 500,  y: 380, reward: 'coin'   },
  { x: 800,  y: 350, reward: 'chili'  },
  { x: 1200, y: 320, reward: 'coins3' },
  { x: 1800, y: 290, reward: 'mega'   },
  { x: 2400, y: 310, reward: 'coin'   },
  { x: 3000, y: 280, reward: 'star'   }, // stjerne i midten
  { x: 3800, y: 300, reward: 'ayran'  },
  { x: 4500, y: 320, reward: 'coins3' },
];

// ---------------------------------------------------------------------------
// Level 3 — Natmadsgaden (night theme, hasRain: true, width: 6000)
//
// Fredag nat. Boss til sidst.
//
// Sections:
//   S1  x    0-1200  Regnvejrs-intro
//   S2  x 1200-2600  Pizza-scooter danger, 2 huller
//   S3  x 2600-4000  Vertikalt afsnit, 4 niveauer
//   S4  x 4000-5200  Pre-boss, tætte platforme
//   Boss x 5200-5900  Åben arena
// ---------------------------------------------------------------------------

const level3Platforms: Platform[] = [
  // ---- Ground segments -------------------------------------------------------
  // S1: no holes (rain intro, let player acclimate)
  { x: 0,    y: 460, width: 1200, height: 80, type: 'ground' },

  // S2: holes at x=1340 (100px) and x=1960 (100px)
  { x: 1200, y: 460, width: 140,  height: 80, type: 'ground' }, // 1200-1340
  { x: 1440, y: 460, width: 520,  height: 80, type: 'ground' }, // 1440-1960
  { x: 2060, y: 460, width: 540,  height: 80, type: 'ground' }, // 2060-2600

  // S3: holes at x=2740 (100px), x=3160 (100px), x=3600 (100px)
  { x: 2600, y: 460, width: 140,  height: 80, type: 'ground' }, // 2600-2740
  { x: 2840, y: 460, width: 320,  height: 80, type: 'ground' }, // 2840-3160
  { x: 3260, y: 460, width: 340,  height: 80, type: 'ground' }, // 3260-3600
  { x: 3700, y: 460, width: 300,  height: 80, type: 'ground' }, // 3700-4000

  // S4: holes at x=4120 (80px), x=4400 (80px), x=4740 (80px), x=5000 (80px)
  { x: 4000, y: 460, width: 120,  height: 80, type: 'ground' }, // 4000-4120
  { x: 4200, y: 460, width: 200,  height: 80, type: 'ground' }, // 4200-4400
  { x: 4480, y: 460, width: 260,  height: 80, type: 'ground' }, // 4480-4740
  { x: 4820, y: 460, width: 180,  height: 80, type: 'ground' }, // 4820-5000
  { x: 5080, y: 460, width: 120,  height: 80, type: 'ground' }, // 5080-5200

  // Boss arena ground: wide continuous floor covering the full arena
  { x: 5200, y: 460, width: 700,  height: 80, type: 'ground' }, // full arena floor

  // ---- S1: 3 lave platforme (neon-lit ledges under rain) --------------------
  { x: 260,  y: 410, width: 160, height: 14, type: 'platform' },
  { x: 600,  y: 390, width: 160, height: 14, type: 'platform' },
  { x: 960,  y: 400, width: 180, height: 14, type: 'platform' },

  // ---- S2: bridges + scooter-zone platforms (platforms over scooter lanes) --
  // Bridge over gap 1340
  { x: 1300, y: 390, width: 180, height: 14, type: 'platform' }, // over gap 1340
  { x: 1460, y: 340, width: 160, height: 14, type: 'platform' }, // above scooter zone
  { x: 1700, y: 310, width: 180, height: 14, type: 'platform' },
  // Bridge over gap 1960
  { x: 1920, y: 390, width: 180, height: 14, type: 'platform' }, // over gap 1960
  { x: 2080, y: 340, width: 180, height: 14, type: 'platform' },
  { x: 2340, y: 310, width: 180, height: 14, type: 'platform' },
  { x: 2520, y: 350, width: 140, height: 14, type: 'platform' },

  // ---- S3: Vertikal sektion — 4 niveauer ------------------------------------
  // Niveau 1 (ground = y:460)
  // Niveau 2 (y:380)
  { x: 2640, y: 380, width: 180, height: 14, type: 'platform' }, // over gap 2740
  { x: 2860, y: 380, width: 180, height: 14, type: 'platform' },
  { x: 3100, y: 380, width: 180, height: 14, type: 'platform' }, // over gap 3160
  { x: 3280, y: 380, width: 180, height: 14, type: 'platform' },
  { x: 3540, y: 380, width: 180, height: 14, type: 'platform' }, // over gap 3600
  { x: 3720, y: 380, width: 180, height: 14, type: 'platform' },
  // Niveau 3 (y:280)
  { x: 2700, y: 280, width: 160, height: 14, type: 'platform' },
  { x: 2950, y: 280, width: 160, height: 14, type: 'platform' },
  { x: 3180, y: 280, width: 160, height: 14, type: 'platform' },
  { x: 3420, y: 280, width: 160, height: 14, type: 'platform' },
  { x: 3640, y: 280, width: 160, height: 14, type: 'platform' },
  { x: 3840, y: 280, width: 160, height: 14, type: 'platform' },
  // Niveau 4 (y:180)
  { x: 2760, y: 180, width: 140, height: 14, type: 'platform' },
  { x: 3020, y: 180, width: 140, height: 14, type: 'platform' },
  { x: 3260, y: 180, width: 140, height: 14, type: 'platform' },
  { x: 3500, y: 180, width: 140, height: 14, type: 'platform' },
  { x: 3760, y: 180, width: 140, height: 14, type: 'platform' },

  // ---- S4: Pre-boss — smallere platforme, hurtig tempo ----------------------
  { x: 4080, y: 390, width: 120, height: 14, type: 'platform' }, // over gap 4120
  { x: 4220, y: 360, width: 120, height: 14, type: 'platform' },
  { x: 4380, y: 390, width: 120, height: 14, type: 'platform' }, // over gap 4400
  { x: 4500, y: 340, width: 120, height: 14, type: 'platform' },
  { x: 4710, y: 390, width: 120, height: 14, type: 'platform' }, // over gap 4740
  { x: 4840, y: 360, width: 120, height: 14, type: 'platform' },
  { x: 4990, y: 390, width: 120, height: 14, type: 'platform' }, // over gap 5000
  { x: 5100, y: 350, width: 120, height: 14, type: 'platform' },

  // ---- Boss arena: platforms to jump on (lets player reach the boss up high) -
  { x: 5260, y: 370, width: 130, height: 14, type: 'platform' }, // left arena platform
  { x: 5470, y: 350, width: 130, height: 14, type: 'platform' }, // center arena platform
  { x: 5680, y: 370, width: 130, height: 14, type: 'platform' }, // right arena platform
];

const level3Enemies: EnemySpawn[] = [
  // --- S1: 3 coldFries + 2 badReview, ingen spawn < x=350 ------------------
  { type: 'coldFries', x: 460,  y: 416, patrolLeft: 360,  patrolRight: 580  },
  { type: 'coldFries', x: 800,  y: 416, patrolLeft: 680,  patrolRight: 920  },
  { type: 'coldFries', x: 1100, y: 416, patrolLeft: 980,  patrolRight: 1180 },
  { type: 'badReview', x: 680,  y: 350, patrolLeft: 560,  patrolRight: 800  },
  { type: 'badReview', x: 1020, y: 330, patrolLeft: 900,  patrolRight: 1140 },

  // --- S2: 3 pizzaScooter (bredt patrol), 4 coldFries + 3 dressingThief ---
  { type: 'pizzaScooter', x: 1550, y: 416, patrolLeft: 1350, patrolRight: 1750 },
  { type: 'pizzaScooter', x: 2100, y: 416, patrolLeft: 1900, patrolRight: 2300 },
  { type: 'pizzaScooter', x: 2450, y: 416, patrolLeft: 2250, patrolRight: 2580 },
  { type: 'coldFries',    x: 1470, y: 326, patrolLeft: 1420, patrolRight: 1540 },
  { type: 'coldFries',    x: 1740, y: 296, patrolLeft: 1680, patrolRight: 1800 },
  { type: 'coldFries',    x: 2110, y: 326, patrolLeft: 2060, patrolRight: 2180 },
  { type: 'coldFries',    x: 2380, y: 296, patrolLeft: 2310, patrolRight: 2450 },
  { type: 'dressingThief', x: 1500, y: 326, patrolLeft: 1440, patrolRight: 1560 },
  { type: 'dressingThief', x: 2090, y: 326, patrolLeft: 2040, patrolRight: 2160 },
  { type: 'dressingThief', x: 2540, y: 336, patrolLeft: 2470, patrolRight: 2610 },

  // --- S3: 4 badReview + 3 dressingThief + 2 pizzaScooter ------------------
  { type: 'badReview',    x: 2760, y: 240, patrolLeft: 2680, patrolRight: 2840 },
  { type: 'badReview',    x: 3060, y: 240, patrolLeft: 2980, patrolRight: 3140 },
  { type: 'badReview',    x: 3320, y: 240, patrolLeft: 3240, patrolRight: 3400 },
  { type: 'badReview',    x: 3620, y: 240, patrolLeft: 3540, patrolRight: 3700 },
  { type: 'dressingThief', x: 2720, y: 366, patrolLeft: 2660, patrolRight: 2780 },
  { type: 'dressingThief', x: 3200, y: 366, patrolLeft: 3140, patrolRight: 3260 },
  { type: 'dressingThief', x: 3660, y: 366, patrolLeft: 3600, patrolRight: 3720 },
  { type: 'pizzaScooter', x: 2900, y: 416, patrolLeft: 2700, patrolRight: 3100 },
  { type: 'pizzaScooter', x: 3500, y: 416, patrolLeft: 3300, patrolRight: 3700 },

  // --- S4: 3 coldFries + 3 badReview + 2 pizzaScooter ----------------------
  { type: 'coldFries', x: 4080, y: 416, patrolLeft: 4000, patrolRight: 4160 },
  { type: 'coldFries', x: 4480, y: 416, patrolLeft: 4400, patrolRight: 4560 },
  { type: 'coldFries', x: 4820, y: 416, patrolLeft: 4740, patrolRight: 4900 },
  { type: 'badReview', x: 4260, y: 320, patrolLeft: 4180, patrolRight: 4340 },
  { type: 'badReview', x: 4560, y: 300, patrolLeft: 4480, patrolRight: 4640 },
  { type: 'badReview', x: 4900, y: 320, patrolLeft: 4820, patrolRight: 4980 },
  { type: 'pizzaScooter', x: 4300, y: 416, patrolLeft: 4200, patrolRight: 4400 },
  { type: 'pizzaScooter', x: 4900, y: 416, patrolLeft: 4820, patrolRight: 5080 },

  // --- Boss arena: MEGA RIVAL BURGER ----------------------------
  { type: 'boss', x: 5400, y: 260, patrolLeft: 5200, patrolRight: 5640 },
];

const level3Collectibles: CollectibleSpawn[] = [
  // ---- S1: coins på ground + platforme, gentle intro ----------------------
  { type: 'coin', x: 150,  y: 432 },
  { type: 'coin', x: 260,  y: 432 },
  { type: 'coin', x: 310,  y: 392 }, // on low platform
  { type: 'coin', x: 360,  y: 392 },
  { type: 'coin', x: 650,  y: 372 }, // on second platform
  { type: 'coin', x: 700,  y: 372 },
  { type: 'coin', x: 1010, y: 382 }, // on third platform
  { type: 'coin', x: 1060, y: 382 },

  // ---- S2: coin arcs over both gaps + rows above scooter zones -------------
  // Arc over gap 1340
  { type: 'coin', x: 1330, y: 360 },
  { type: 'coin', x: 1350, y: 342 },
  { type: 'coin', x: 1370, y: 336 },
  { type: 'coin', x: 1390, y: 342 },
  { type: 'coin', x: 1410, y: 360 },
  // Trail above scooter zone (on elevated platforms)
  { type: 'coin', x: 1490, y: 322 },
  { type: 'coin', x: 1560, y: 322 },
  // Arc over gap 1960
  { type: 'coin', x: 1950, y: 360 },
  { type: 'coin', x: 1970, y: 342 },
  { type: 'coin', x: 1990, y: 336 },
  { type: 'coin', x: 2010, y: 342 },
  { type: 'coin', x: 2030, y: 360 },
  // Trail above scooter zone 2
  { type: 'coin', x: 2110, y: 322 },
  { type: 'coin', x: 2200, y: 322 },

  // ---- S3: coins at all 4 vertical niveauer, guide spilleren op/ned --------
  // Niveau 2 (y:380)
  { type: 'coin', x: 2690, y: 362 },
  { type: 'coin', x: 2900, y: 362 },
  { type: 'coin', x: 3150, y: 362 },
  // Niveau 3 (y:280)
  { type: 'coin', x: 2750, y: 262 },
  { type: 'coin', x: 3010, y: 262 },
  { type: 'coin', x: 3260, y: 262 },
  // Niveau 4 (y:180) — reward for climbing
  { type: 'coin', x: 2810, y: 162 },
  { type: 'coin', x: 3070, y: 162 },
  { type: 'coin', x: 3310, y: 162 },

  // ---- S4: coins threading through pre-boss gauntlet ----------------------
  { type: 'coin', x: 4110, y: 372 },
  { type: 'coin', x: 4250, y: 342 },
  { type: 'coin', x: 4420, y: 372 },
  { type: 'coin', x: 4540, y: 322 },
  { type: 'coin', x: 4740, y: 372 },
  { type: 'coin', x: 4870, y: 342 },
  { type: 'coin', x: 5020, y: 372 },
  { type: 'coin', x: 5130, y: 332 },

  // ---- Boss arena: 3 coins luring player past boss -------------------------
  { type: 'coin', x: 5580, y: 432 },
  { type: 'coin', x: 5640, y: 432 },
  { type: 'coin', x: 5700, y: 432 },

  // ---- Review stars: spread across alle sektioner + verticale udfordringer --
  { type: 'review', x: 660,  y: 372 }, // S1 second platform
  { type: 'review', x: 1020, y: 382 }, // S1 third platform
  { type: 'review', x: 1510, y: 322 }, // S2 above scooter
  { type: 'review', x: 2130, y: 322 }, // S2 above scooter 2
  { type: 'review', x: 2770, y: 162 }, // S3 niveau 4
  { type: 'review', x: 3080, y: 162 }, // S3 niveau 4
  { type: 'review', x: 3320, y: 162 }, // S3 niveau 4
  { type: 'review', x: 3820, y: 262 }, // S3 niveau 3
  { type: 'review', x: 5140, y: 332 }, // S4 near boss entrance
  { type: 'review', x: 5760, y: 372 }, // boss arena right ledge
  { type: 'review', x: 5820, y: 432 }, // past boss — goal area
  { type: 'review', x: 5840, y: 432 },
];

const level3Powerups: PowerupSpawn[] = [
  { type: 'chili',  x: 500,  y: 430 }, // S1: tidlig chili mod regnen
  { type: 'mega',   x: 3300, y: 262 }, // S3: på niveau 3 platform (x=3180)
  { type: 'ayran',  x: 2900, y: 430 }, // S3: ground-level refill
  { type: 'ayran',  x: 4900, y: 430 }, // S4: pre-boss refill
  { type: 'shield', x: 4500, y: 322 }, // S4: shield til gauntlet
  { type: 'chili',  x: 5150, y: 430 }, // Lige inden boss-arenaen
];

const level3QuestionBlocks: QuestionBlockSpawn[] = [
  { x: 400,  y: 380, reward: 'coin'   },
  { x: 700,  y: 350, reward: 'coins3' },
  { x: 1200, y: 320, reward: 'chili'  },
  { x: 1800, y: 290, reward: 'mega'   },
  { x: 2500, y: 310, reward: 'star'   },
  { x: 3000, y: 280, reward: 'coin'   },
  { x: 3700, y: 300, reward: 'ayran'  },
  { x: 4300, y: 320, reward: 'coins3' },
  { x: 4800, y: 290, reward: 'star'   }, // pre-boss stjerne
  { x: 5100, y: 360, reward: 'chili'  }, // direkte inden boss-arena
];

// ---------------------------------------------------------------------------
// Level map
// ---------------------------------------------------------------------------

const levels: Record<LevelId, LevelData> = {
  1: {
    id: 1,
    name: 'Herlev Hovedgade',
    width: 5000,
    platforms: level1Platforms,
    enemySpawns: level1Enemies,
    collectibleSpawns: level1Collectibles,
    powerupSpawns: level1Powerups,
    questionBlockSpawns: level1QuestionBlocks,
    goalX: 4700,
    theme: 'street',
    hasRain: false,
    storyIntro: 'Natten er faldet over Herlev. Yasin opdager at hans urformels 100-årige opskrift er stjålet af MegaBurger Inc. Spor fører til Herlev Hovedgade...',
    storyOutro: 'Yasin finder et tip: opskriften er i MegaBurgers hemmelige fabrik!',
  },
  2: {
    id: 2,
    name: 'Kebabkøkkenet',
    width: 5600,
    platforms: level2Platforms,
    enemySpawns: level2Enemies,
    collectibleSpawns: level2Collectibles,
    powerupSpawns: level2Powerups,
    questionBlockSpawns: level2QuestionBlocks,
    goalX: 5350,
    theme: 'kitchen',
    hasRain: false,
    storyIntro: 'Opskriften er gemt i MegaBurgers hemmelige fabrik. Chili-dæmonerne vogter hvert hjørne...',
    storyOutro: 'Yasin finder opskriftens første halvdel! Men MegaBurger Boss har den anden halvdel...',
  },
  3: {
    id: 3,
    name: 'Natmadsgaden',
    width: 6000,
    platforms: level3Platforms,
    enemySpawns: level3Enemies,
    collectibleSpawns: level3Collectibles,
    powerupSpawns: level3Powerups,
    questionBlockSpawns: level3QuestionBlocks,
    goalX: 5850,
    theme: 'night',
    hasRain: true,
    storyIntro: 'Den endelige konfrontation. MegaBurger Boss venter. Han har den komplette opskrift og vil brænde den for altid...',
    storyOutro: 'OPSKRIFTEN ER REDDET! Yasin vender hjem til jubel. Herlev er frit. Kebabkulturen lever!',
  },
};

export function getLevel(id: LevelId): LevelData {
  return levels[id];
}
