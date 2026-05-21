import type { LevelData } from './types'

const LEVELS: LevelData[] = [
  // ── LEVEL 1 ─────────────────────────────────────────────────────────────
  // 3 small pits (60px each), easy floating platforms, 2 enemies
  {
    width: 3000,
    bgIndex: 1,
    platforms: [
      // Ground segments
      { x: 0,    y: 510, w: 340, h: 60 },  // start ground
      { x: 400,  y: 510, w: 300, h: 60 },  // after pit 1 (60px gap)
      { x: 760,  y: 510, w: 340, h: 60 },  // after pit 2 (60px gap)
      { x: 1180, y: 510, w: 380, h: 60 },  // after pit 3 (80px gap — slight escalation)
      { x: 1640, y: 510, w: 360, h: 60 },
      { x: 2080, y: 510, w: 400, h: 60 },
      { x: 2560, y: 510, w: 380, h: 60 },
      { x: 2900, y: 510, w: 100, h: 60 },  // final ledge
      // Floating platforms (bridges/shortcuts over pits)
      { x: 345,  y: 390, w: 110, h: 18 },  // over pit 1
      { x: 715,  y: 360, w: 100, h: 18 },  // over pit 2
      { x: 1110, y: 370, w: 120, h: 18 },  // over pit 3
      { x: 1560, y: 330, w: 110, h: 18 },
      { x: 2000, y: 350, w: 120, h: 18 },
      { x: 2480, y: 320, w: 110, h: 18 },
      { x: 2820, y: 360, w: 100, h: 18 },
    ],
    enemyDefs: [
      { type: 'onion', x: 500,  y: 450 },
      { type: 'fries', x: 1300, y: 450 },
    ],
    powerupDefs: [
      { type: 'chili',  x: 360, y: 362 },   // on platform over pit 1
      { type: 'garlic', x: 1575, y: 302 },  // on elevated platform
    ],
    coinDefs: [
      { x: 80,  y: 470 }, { x: 120, y: 470 }, { x: 180, y: 470 },
      { x: 420, y: 470 }, { x: 800, y: 470 }, { x: 840, y: 470 },
      { x: 360, y: 360 }, { x: 730, y: 330 },
      { x: 1220, y: 470 }, { x: 1680, y: 470 }, { x: 1720, y: 470 },
      { x: 1570, y: 300 }, { x: 2100, y: 470 }, { x: 2590, y: 470 },
      // coin arc
      { x: 200, y: 380 }, { x: 240, y: 360 }, { x: 280, y: 345 },
      { x: 320, y: 345 }, { x: 360, y: 360 }, { x: 400, y: 380 },
    ],
    questionBoxDefs: [
      { type: 'chili',  x: 400,  y: 350 },
      { type: 'garlic', x: 900,  y: 350 },
      { type: 'chili',  x: 1500, y: 350 },
    ],
    warpPipes: [],
    goalX: 2850,
  },

  // ── LEVEL 2 ─────────────────────────────────────────────────────────────
  // 4 pits (65px), more platforms, 3 enemies
  {
    width: 3200,
    bgIndex: 2,
    platforms: [
      // Ground segments
      { x: 0,    y: 510, w: 320, h: 60 },
      { x: 385,  y: 510, w: 280, h: 60 },  // pit 1: 65px
      { x: 730,  y: 510, w: 300, h: 60 },  // pit 2: 65px
      { x: 1095, y: 510, w: 340, h: 60 },  // pit 3: 65px
      { x: 1500, y: 510, w: 310, h: 60 },  // pit 4: 65px (gap from 1435)
      { x: 1880, y: 510, w: 360, h: 60 },
      { x: 2320, y: 510, w: 380, h: 60 },
      { x: 2780, y: 510, w: 360, h: 60 },
      { x: 3100, y: 510, w: 100, h: 60 },
      // Floating platforms
      { x: 325,  y: 380, w: 110, h: 18 },
      { x: 670,  y: 350, w: 110, h: 18 },
      { x: 1035, y: 360, w: 110, h: 18 },
      { x: 1440, y: 340, w: 110, h: 18 },
      { x: 1820, y: 360, w: 100, h: 18 },
      { x: 2240, y: 320, w: 120, h: 18 },
      { x: 2700, y: 340, w: 120, h: 18 },
      { x: 3030, y: 360, w: 100, h: 18 },
    ],
    enemyDefs: [
      { type: 'onion',  x: 460,  y: 450 },
      { type: 'fries',  x: 830,  y: 450 },
      { type: 'sauce',  x: 1180, y: 450 },
      { type: 'onion',  x: 1590, y: 450 },
      { type: 'fries',  x: 2400, y: 450 },
    ],
    powerupDefs: [
      { type: 'chili',  x: 342,  y: 352 },
      { type: 'mega',   x: 1050, y: 332 },
      { type: 'garlic', x: 2260, y: 292 },
    ],
    coinDefs: [
      { x: 80,   y: 470 }, { x: 140, y: 470 },
      { x: 410,  y: 470 }, { x: 760, y: 470 },
      { x: 340,  y: 350 }, { x: 685, y: 320 },
      { x: 1120, y: 470 }, { x: 1050, y: 330 },
      { x: 1540, y: 470 }, { x: 1910, y: 470 },
      { x: 2360, y: 470 }, { x: 2255, y: 290 },
      { x: 2810, y: 470 }, { x: 3120, y: 470 },
      // coin arc
      { x: 420, y: 380 }, { x: 460, y: 360 }, { x: 500, y: 345 },
      { x: 540, y: 345 }, { x: 580, y: 360 }, { x: 620, y: 380 },
    ],
    questionBoxDefs: [
      { type: 'garlic', x: 500,  y: 350 },
      { type: 'chili',  x: 1100, y: 350 },
      { type: 'garlic', x: 1800, y: 350 },
    ],
    warpPipes: [],
    goalX: 3050,
  },

  // ── LEVEL 3 ─────────────────────────────────────────────────────────────
  // 5 pits (70px), enemies on platforms, 4 enemies
  {
    width: 3400,
    bgIndex: 3,
    platforms: [
      // Ground segments
      { x: 0,    y: 510, w: 300, h: 60 },
      { x: 370,  y: 510, w: 280, h: 60 },  // pit 1: 70px
      { x: 720,  y: 510, w: 300, h: 60 },  // pit 2: 70px
      { x: 1090, y: 510, w: 310, h: 60 },  // pit 3: 70px
      { x: 1470, y: 510, w: 290, h: 60 },  // pit 4: 70px (gap from 1400)
      { x: 1840, y: 510, w: 320, h: 60 },  // pit 5: 70px (gap from 1760)
      { x: 2240, y: 510, w: 360, h: 60 },
      { x: 2680, y: 510, w: 360, h: 60 },
      { x: 3120, y: 510, w: 230, h: 60 },
      // Floating platforms
      { x: 305,  y: 370, w: 110, h: 18 },
      { x: 650,  y: 340, w: 120, h: 18 },
      { x: 1015, y: 360, w: 120, h: 18 },
      { x: 1400, y: 340, w: 120, h: 18 },
      { x: 1760, y: 350, w: 130, h: 18 },
      { x: 2160, y: 320, w: 130, h: 18 },
      { x: 2600, y: 310, w: 120, h: 18 },
      { x: 3040, y: 340, w: 120, h: 18 },
    ],
    enemyDefs: [
      { type: 'onion',  x: 420,  y: 450 },
      { type: 'fire',   x: 660,  y: 296 },   // on platform (340-44)
      { type: 'fries',  x: 1150, y: 450 },
      { type: 'sauce',  x: 1410, y: 296 },   // on platform (340-44)
      { type: 'onion',  x: 1900, y: 450 },
      { type: 'fries',  x: 2300, y: 450 },
      { type: 'fire',   x: 2615, y: 266 },   // on platform (310-44)
    ],
    powerupDefs: [
      { type: 'chili',  x: 320,  y: 342 },
      { type: 'mega',   x: 1030, y: 332 },
      { type: 'garlic', x: 2610, y: 282 },   // on platform (310-28)
    ],
    coinDefs: [
      { x: 80,   y: 470 }, { x: 150, y: 470 },
      { x: 400,  y: 470 }, { x: 665, y: 310 },
      { x: 750,  y: 470 }, { x: 1120, y: 470 },
      { x: 1025, y: 330 }, { x: 1415, y: 310 },
      { x: 1510, y: 470 }, { x: 1870, y: 470 },
      { x: 2165, y: 290 }, { x: 2220, y: 290 },
      { x: 2720, y: 470 }, { x: 3150, y: 470 },
      // coin arc
      { x: 740, y: 380 }, { x: 780, y: 360 }, { x: 820, y: 345 },
      { x: 860, y: 345 }, { x: 900, y: 360 }, { x: 940, y: 380 },
    ],
    questionBoxDefs: [
      { type: 'chili',  x: 600,  y: 350 },
      { type: 'garlic', x: 1200, y: 350 },
      { type: 'chili',  x: 2000, y: 350 },
    ],
    warpPipes: [{ x: 600, y: 450, w: 48, h: 60, targetLevel: 4 }],
    goalX: 3250,
  },

  // ── LEVEL 4 ─────────────────────────────────────────────────────────────
  // 6 pits (mixed 60-75px), introducing scooter enemies
  {
    width: 3600,
    bgIndex: 1,
    platforms: [
      // Ground segments
      { x: 0,    y: 510, w: 300, h: 60 },
      { x: 360,  y: 510, w: 260, h: 60 },  // pit 1: 60px
      { x: 695,  y: 510, w: 280, h: 60 },  // pit 2: 75px (gap from 620)
      { x: 1050, y: 510, w: 290, h: 60 },  // pit 3: 75px (gap from 975)
      { x: 1415, y: 510, w: 280, h: 60 },  // pit 4: 75px (gap from 1340)
      { x: 1770, y: 510, w: 300, h: 60 },  // pit 5: 70px (gap from 1695)
      { x: 2140, y: 510, w: 300, h: 60 },  // pit 6: 70px (gap from 2070)
      { x: 2510, y: 510, w: 360, h: 60 },
      { x: 2950, y: 510, w: 360, h: 60 },
      { x: 3400, y: 510, w: 150, h: 60 },
      // Floating platforms
      { x: 295,  y: 380, w: 110, h: 18 },
      { x: 625,  y: 350, w: 120, h: 18 },
      { x: 975,  y: 360, w: 125, h: 18 },
      { x: 1340, y: 340, w: 125, h: 18 },
      { x: 1695, y: 350, w: 125, h: 18 },
      { x: 2070, y: 330, w: 120, h: 18 },
      { x: 2430, y: 320, w: 130, h: 18 },
      { x: 2870, y: 330, w: 130, h: 18 },
      { x: 3320, y: 350, w: 120, h: 18 },
    ],
    enemyDefs: [
      { type: 'scooter', x: 400,  y: 450 },
      { type: 'onion',   x: 730,  y: 450 },
      { type: 'scooter', x: 1090, y: 450 },
      { type: 'fire',    x: 1355, y: 296 },  // on platform (340-44)
      { type: 'scooter', x: 1820, y: 450 },
      { type: 'fries',   x: 2160, y: 450 },
      { type: 'scooter', x: 2560, y: 450 },
      { type: 'sauce',   x: 2985, y: 450 },
    ],
    powerupDefs: [
      { type: 'chili',  x: 310,  y: 352 },
      { type: 'mega',   x: 990,  y: 332 },
      { type: 'garlic', x: 2445, y: 292 },
    ],
    coinDefs: [
      { x: 80,   y: 470 }, { x: 140, y: 470 },
      { x: 380,  y: 470 }, { x: 635, y: 320 },
      { x: 720,  y: 470 }, { x: 980, y: 330 },
      { x: 1080, y: 470 }, { x: 1360, y: 310 },
      { x: 1450, y: 470 }, { x: 1800, y: 470 },
      { x: 2075, y: 300 }, { x: 2170, y: 470 },
      { x: 2440, y: 290 }, { x: 2550, y: 470 },
      { x: 2990, y: 470 }, { x: 3430, y: 470 },
    ],
    questionBoxDefs: [
      { type: 'garlic', x: 700,  y: 350 },
      { type: 'chili',  x: 1400, y: 350 },
      { type: 'garlic', x: 2200, y: 350 },
    ],
    warpPipes: [],
    goalX: 3450,
  },

  // ── LEVEL 5 ─────────────────────────────────────────────────────────────
  // 7 pits (70-80px), some sections require platform hopping
  {
    width: 3800,
    bgIndex: 2,
    platforms: [
      // Ground segments
      { x: 0,    y: 510, w: 280, h: 60 },
      { x: 350,  y: 510, w: 260, h: 60 },  // pit 1: 70px
      { x: 690,  y: 510, w: 270, h: 60 },  // pit 2: 80px (gap from 610)
      { x: 1040, y: 510, w: 260, h: 60 },  // pit 3: 80px (gap from 960)
      { x: 1380, y: 510, w: 260, h: 60 },  // pit 4: 80px (gap from 1300)
      { x: 1720, y: 510, w: 270, h: 60 },  // pit 5: 80px (gap from 1640)
      { x: 2060, y: 510, w: 280, h: 60 },  // pit 6: 70px (gap from 1990)
      { x: 2400, y: 510, w: 270, h: 60 },  // pit 7: 70px (gap from 2330)
      { x: 2740, y: 510, w: 340, h: 60 },
      { x: 3180, y: 510, w: 340, h: 60 },
      { x: 3620, y: 510, w: 130, h: 60 },
      // Floating platforms (some chained — need platform hopping)
      { x: 285,  y: 380, w: 110, h: 18 },
      { x: 612,  y: 350, w: 120, h: 18 },
      { x: 962,  y: 340, w: 120, h: 18 },
      { x: 1302, y: 360, w: 120, h: 18 },
      { x: 1642, y: 340, w: 120, h: 18 },
      { x: 1992, y: 320, w: 120, h: 18 },
      { x: 2332, y: 310, w: 120, h: 18 },
      { x: 2660, y: 330, w: 130, h: 18 },
      { x: 3100, y: 320, w: 130, h: 18 },
      { x: 3545, y: 340, w: 120, h: 18 },
      // Mid-air stepping platforms in trickier sections
      { x: 1200, y: 280, w: 90,  h: 18 },  // high route over pits 3-4
      { x: 1560, y: 260, w: 90,  h: 18 },
    ],
    enemyDefs: [
      { type: 'onion',   x: 390,  y: 450 },
      { type: 'scooter', x: 730,  y: 450 },
      { type: 'fire',    x: 973,  y: 296 },   // on platform
      { type: 'fries',   x: 1100, y: 450 },
      { type: 'sauce',   x: 1315, y: 316 },   // on platform
      { type: 'scooter', x: 1760, y: 450 },
      { type: 'fire',    x: 2100, y: 450 },
      { type: 'onion',   x: 2440, y: 450 },
      { type: 'scooter', x: 2790, y: 450 },
      { type: 'fries',   x: 3220, y: 450 },
    ],
    powerupDefs: [
      { type: 'chili',  x: 300,  y: 352 },
      { type: 'mega',   x: 1210, y: 252 },   // high platform
      { type: 'garlic', x: 2675, y: 302 },
    ],
    coinDefs: [
      { x: 80,   y: 470 }, { x: 370, y: 470 },
      { x: 620,  y: 320 }, { x: 710, y: 470 },
      { x: 970,  y: 310 }, { x: 1060, y: 470 },
      { x: 1205, y: 250 }, { x: 1250, y: 250 },
      { x: 1400, y: 470 }, { x: 1565, y: 230 },
      { x: 1740, y: 470 }, { x: 2080, y: 470 },
      { x: 1997, y: 290 }, { x: 2420, y: 470 },
      { x: 2340, y: 280 }, { x: 2770, y: 470 },
      { x: 3200, y: 470 }, { x: 3650, y: 470 },
    ],
    questionBoxDefs: [
      { type: 'chili',  x: 150,  y: 350 },
      { type: 'garlic', x: 800,  y: 350 },
      { type: 'mega',   x: 2200, y: 350 },
    ],
    warpPipes: [],
    goalX: 3650,
  },

  // ── LEVEL 6 ─────────────────────────────────────────────────────────────
  // 8 pits, some 80px pits, fire demon enemies introduced heavily
  {
    width: 4000,
    bgIndex: 3,
    platforms: [
      // Ground segments
      { x: 0,    y: 510, w: 270, h: 60 },
      { x: 340,  y: 510, w: 250, h: 60 },  // pit 1: 70px
      { x: 660,  y: 510, w: 250, h: 60 },  // pit 2: 70px (gap from 590)
      { x: 990,  y: 510, w: 260, h: 60 },  // pit 3: 80px (gap from 910)
      { x: 1330, y: 510, w: 250, h: 60 },  // pit 4: 80px (gap from 1250)
      { x: 1660, y: 510, w: 260, h: 60 },  // pit 5: 80px (gap from 1580)
      { x: 2000, y: 510, w: 260, h: 60 },  // pit 6: 80px (gap from 1920)
      { x: 2340, y: 510, w: 260, h: 60 },  // pit 7: 80px (gap from 2260)
      { x: 2680, y: 510, w: 260, h: 60 },  // pit 8: 80px (gap from 2600)
      { x: 3020, y: 510, w: 320, h: 60 },
      { x: 3420, y: 510, w: 320, h: 60 },
      { x: 3820, y: 510, w: 130, h: 60 },
      // Floating platforms
      { x: 272,  y: 380, w: 115, h: 18 },
      { x: 590,  y: 350, w: 120, h: 18 },
      { x: 912,  y: 340, w: 120, h: 18 },
      { x: 1252, y: 320, w: 125, h: 18 },
      { x: 1582, y: 310, w: 125, h: 18 },
      { x: 1922, y: 320, w: 125, h: 18 },
      { x: 2262, y: 300, w: 125, h: 18 },
      { x: 2602, y: 300, w: 125, h: 18 },
      { x: 2940, y: 320, w: 130, h: 18 },
      { x: 3340, y: 310, w: 130, h: 18 },
      { x: 3740, y: 340, w: 120, h: 18 },
      // Upper tier
      { x: 1130, y: 250, w: 100, h: 18 },
      { x: 1440, y: 240, w: 100, h: 18 },
    ],
    enemyDefs: [
      { type: 'fire',    x: 380,  y: 450 },
      { type: 'scooter', x: 700,  y: 450 },
      { type: 'fire',    x: 925,  y: 296 },   // on platform
      { type: 'onion',   x: 1030, y: 450 },
      { type: 'fire',    x: 1267, y: 276 },   // on platform
      { type: 'scooter', x: 1700, y: 450 },
      { type: 'fire',    x: 1937, y: 276 },   // on platform
      { type: 'fries',   x: 2040, y: 450 },
      { type: 'fire',    x: 2277, y: 256 },   // on platform
      { type: 'scooter', x: 2720, y: 450 },
      { type: 'fire',    x: 2955, y: 276 },
      { type: 'sauce',   x: 3060, y: 450 },
    ],
    powerupDefs: [
      { type: 'chili',  x: 288,  y: 352 },
      { type: 'mega',   x: 1145, y: 222 },    // high upper tier
      { type: 'garlic', x: 2617, y: 272 },
    ],
    coinDefs: [
      { x: 80,   y: 470 }, { x: 360, y: 470 },
      { x: 600,  y: 320 }, { x: 680, y: 470 },
      { x: 918,  y: 310 }, { x: 1010, y: 470 },
      { x: 1140, y: 220 }, { x: 1185, y: 220 },
      { x: 1360, y: 470 }, { x: 1447, y: 210 },
      { x: 1690, y: 470 }, { x: 2030, y: 470 },
      { x: 1930, y: 290 }, { x: 2370, y: 470 },
      { x: 2610, y: 270 }, { x: 2710, y: 470 },
      { x: 3050, y: 470 }, { x: 3460, y: 470 },
      { x: 3850, y: 470 },
    ],
    questionBoxDefs: [
      { type: 'garlic', x: 120,  y: 350 },
      { type: 'chili',  x: 1050, y: 350 },
      { type: 'mega',   x: 3100, y: 350 },
    ],
    warpPipes: [],
    goalX: 3850,
  },

  // ── LEVEL 7 ─────────────────────────────────────────────────────────────
  // 9 pits (75-85px), stacked multi-level platforms
  {
    width: 4200,
    bgIndex: 1,
    platforms: [
      // Ground segments
      { x: 0,    y: 510, w: 260, h: 60 },
      { x: 335,  y: 510, w: 240, h: 60 },  // pit 1: 75px
      { x: 650,  y: 510, w: 240, h: 60 },  // pit 2: 75px (gap from 575)
      { x: 970,  y: 510, w: 240, h: 60 },  // pit 3: 80px (gap from 890)
      { x: 1290, y: 510, w: 240, h: 60 },  // pit 4: 80px (gap from 1210)
      { x: 1610, y: 510, w: 240, h: 60 },  // pit 5: 80px (gap from 1530)
      { x: 1930, y: 510, w: 240, h: 60 },  // pit 6: 80px (gap from 1850)
      { x: 2260, y: 510, w: 240, h: 60 },  // pit 7: 85px (gap from 2170)
      { x: 2590, y: 510, w: 240, h: 60 },  // pit 8: 85px (gap from 2505)
      { x: 2920, y: 510, w: 240, h: 60 },  // pit 9: 85px (gap from 2830)
      { x: 3250, y: 510, w: 340, h: 60 },
      { x: 3680, y: 510, w: 350, h: 60 },
      { x: 4100, y: 510, w: 100, h: 60 },
      // Floating platform tier 1
      { x: 262,  y: 380, w: 120, h: 18 },
      { x: 577,  y: 360, w: 120, h: 18 },
      { x: 892,  y: 350, w: 120, h: 18 },
      { x: 1212, y: 340, w: 120, h: 18 },
      { x: 1532, y: 330, w: 120, h: 18 },
      { x: 1852, y: 320, w: 120, h: 18 },
      { x: 2172, y: 310, w: 125, h: 18 },
      { x: 2507, y: 310, w: 125, h: 18 },
      { x: 2832, y: 310, w: 125, h: 18 },
      { x: 3170, y: 320, w: 130, h: 18 },
      { x: 3600, y: 340, w: 130, h: 18 },
      { x: 4020, y: 360, w: 120, h: 18 },
      // Floating platform tier 2 (stacked higher)
      { x: 500,  y: 270, w: 100, h: 18 },
      { x: 820,  y: 250, w: 100, h: 18 },
      { x: 1140, y: 260, w: 100, h: 18 },
      { x: 1460, y: 240, w: 100, h: 18 },
      { x: 1780, y: 240, w: 100, h: 18 },
    ],
    enemyDefs: [
      { type: 'fire',    x: 375,  y: 450 },
      { type: 'scooter', x: 690,  y: 450 },
      { type: 'fire',    x: 505,  y: 226 },   // on upper tier
      { type: 'onion',   x: 1010, y: 450 },
      { type: 'fire',    x: 825,  y: 206 },   // on upper tier
      { type: 'scooter', x: 1330, y: 450 },
      { type: 'envelope',x: 1145, y: 216 },   // on upper tier
      { type: 'fire',    x: 1650, y: 450 },
      { type: 'scooter', x: 1970, y: 450 },
      { type: 'fire',    x: 2300, y: 450 },
      { type: 'envelope',x: 2178, y: 266 },
      { type: 'sauce',   x: 2630, y: 450 },
      { type: 'fire',    x: 2838, y: 266 },
      { type: 'scooter', x: 2960, y: 450 },
      { type: 'fire',    x: 3290, y: 450 },
    ],
    powerupDefs: [
      { type: 'chili',  x: 278,  y: 352 },
      { type: 'mega',   x: 830,  y: 222 },   // upper tier
      { type: 'garlic', x: 2520, y: 282 },
    ],
    coinDefs: [
      { x: 80,   y: 470 }, { x: 355, y: 470 },
      { x: 597,  y: 330 }, { x: 510, y: 240 },
      { x: 670,  y: 470 }, { x: 825, y: 220 },
      { x: 990,  y: 470 }, { x: 1148, y: 230 },
      { x: 1230, y: 470 }, { x: 1464, y: 210 },
      { x: 1550, y: 470 }, { x: 1785, y: 210 },
      { x: 1640, y: 470 }, { x: 2180, y: 280 },
      { x: 1950, y: 470 }, { x: 2280, y: 470 },
      { x: 2610, y: 470 }, { x: 2520, y: 280 },
      { x: 2840, y: 280 }, { x: 2940, y: 470 },
      { x: 3280, y: 470 }, { x: 3710, y: 470 },
    ],
    questionBoxDefs: [
      { type: 'chili',  x: 120,  y: 350 },
      { type: 'mega',   x: 1050, y: 350 },
      { type: 'garlic', x: 3050, y: 350 },
    ],
    warpPipes: [],
    goalX: 4050,
  },

  // ── LEVEL 8 ─────────────────────────────────────────────────────────────
  // 10 pits, longer gaps, envelope enemies introduced heavily
  {
    width: 4400,
    bgIndex: 2,
    platforms: [
      // Ground segments
      { x: 0,    y: 510, w: 250, h: 60 },
      { x: 325,  y: 510, w: 240, h: 60 },  // pit 1: 75px
      { x: 635,  y: 510, w: 240, h: 60 },  // pit 2: 70px (gap from 565)
      { x: 955,  y: 510, w: 240, h: 60 },  // pit 3: 80px (gap from 875)
      { x: 1280, y: 510, w: 240, h: 60 },  // pit 4: 85px (gap from 1195)
      { x: 1610, y: 510, w: 240, h: 60 },  // pit 5: 85px (gap from 1520)
      { x: 1940, y: 510, w: 240, h: 60 },  // pit 6: 85px (gap from 1850)
      { x: 2280, y: 510, w: 240, h: 60 },  // pit 7: 90px (gap from 2180)
      { x: 2620, y: 510, w: 240, h: 60 },  // pit 8: 90px (gap from 2520) ← needs chili
      { x: 2960, y: 510, w: 240, h: 60 },  // pit 9: 90px (gap from 2860)
      { x: 3300, y: 510, w: 240, h: 60 },  // pit 10: 90px (gap from 3200)
      { x: 3620, y: 510, w: 320, h: 60 },
      { x: 4040, y: 510, w: 310, h: 60 },
      // Floating platforms
      { x: 252,  y: 370, w: 120, h: 18 },
      { x: 567,  y: 345, w: 120, h: 18 },
      { x: 877,  y: 330, w: 120, h: 18 },
      { x: 1197, y: 320, w: 125, h: 18 },
      { x: 1522, y: 310, w: 125, h: 18 },
      { x: 1852, y: 300, w: 125, h: 18 },
      { x: 2182, y: 295, w: 125, h: 18 },
      { x: 2522, y: 285, w: 125, h: 18 },  // platform before 90px pit
      { x: 2862, y: 285, w: 125, h: 18 },
      { x: 3202, y: 295, w: 130, h: 18 },
      { x: 3540, y: 320, w: 130, h: 18 },
      { x: 3960, y: 340, w: 130, h: 18 },
      // Upper tier
      { x: 450,  y: 255, w: 100, h: 18 },
      { x: 770,  y: 240, w: 100, h: 18 },
      { x: 1110, y: 245, w: 100, h: 18 },
      { x: 1440, y: 235, w: 100, h: 18 },
      { x: 1770, y: 230, w: 100, h: 18 },
    ],
    enemyDefs: [
      { type: 'envelope', x: 365,  y: 450 },
      { type: 'fire',     x: 573,  y: 301 },   // on floating plat
      { type: 'scooter',  x: 675,  y: 450 },
      { type: 'envelope', x: 456,  y: 211 },   // on upper tier
      { type: 'fire',     x: 995,  y: 450 },
      { type: 'envelope', x: 776,  y: 196 },   // on upper tier
      { type: 'scooter',  x: 1320, y: 450 },
      { type: 'fire',     x: 1116, y: 201 },
      { type: 'envelope', x: 1650, y: 450 },
      { type: 'scooter',  x: 1980, y: 450 },
      { type: 'fire',     x: 1858, y: 256 },
      { type: 'envelope', x: 2320, y: 450 },
      { type: 'fire',     x: 2528, y: 241 },
      { type: 'scooter',  x: 2660, y: 450 },
      { type: 'envelope', x: 2868, y: 241 },
      { type: 'fire',     x: 3000, y: 450 },
      { type: 'scooter',  x: 3340, y: 450 },
      { type: 'envelope', x: 3660, y: 450 },
    ],
    powerupDefs: [
      { type: 'chili',  x: 268,  y: 342 },
      { type: 'mega',   x: 780,  y: 212 },    // upper tier
      { type: 'chili',  x: 2537, y: 257 },   // on platform before 90px pit — essential
      { type: 'garlic', x: 2875, y: 257 },
    ],
    coinDefs: [
      { x: 80,   y: 470 }, { x: 345, y: 470 },
      { x: 578,  y: 315 }, { x: 460, y: 225 },
      { x: 655,  y: 470 }, { x: 780, y: 210 },
      { x: 975,  y: 470 }, { x: 1118, y: 215 },
      { x: 1300, y: 470 }, { x: 1447, y: 205 },
      { x: 1630, y: 470 }, { x: 1960, y: 470 },
      { x: 1860, y: 270 }, { x: 2300, y: 470 },
      { x: 2190, y: 265 }, { x: 2660, y: 470 },
      { x: 2530, y: 255 }, { x: 2873, y: 255 },
      { x: 3000, y: 470 }, { x: 3208, y: 265 },
      { x: 3340, y: 470 }, { x: 3660, y: 470 },
      { x: 4070, y: 470 },
    ],
    questionBoxDefs: [],
    warpPipes: [],
    goalX: 4250,
  },

  // ── LEVEL 9 ─────────────────────────────────────────────────────────────
  // 10+ pits, some 90px gaps (need chili), multi-level platforms
  {
    width: 4600,
    bgIndex: 3,
    platforms: [
      // Ground segments — 11 pits
      { x: 0,    y: 510, w: 240, h: 60 },
      { x: 315,  y: 510, w: 230, h: 60 },  // pit 1: 75px
      { x: 620,  y: 510, w: 230, h: 60 },  // pit 2: 75px (gap from 545)
      { x: 930,  y: 510, w: 230, h: 60 },  // pit 3: 80px (gap from 850)
      { x: 1245, y: 510, w: 225, h: 60 },  // pit 4: 85px (gap from 1160)
      { x: 1560, y: 510, w: 225, h: 60 },  // pit 5: 90px (gap from 1470) ← chili needed
      { x: 1875, y: 510, w: 225, h: 60 },  // pit 6: 90px (gap from 1785)
      { x: 2190, y: 510, w: 225, h: 60 },  // pit 7: 90px (gap from 2100)
      { x: 2510, y: 510, w: 225, h: 60 },  // pit 8: 90px (gap from 2415)
      { x: 2830, y: 510, w: 225, h: 60 },  // pit 9: 90px (gap from 2735)
      { x: 3155, y: 510, w: 225, h: 60 },  // pit 10: 85px (gap from 3055)
      { x: 3475, y: 510, w: 225, h: 60 },  // pit 11: 95px (gap from 3380)
      { x: 3800, y: 510, w: 320, h: 60 },
      { x: 4220, y: 510, w: 320, h: 60 },
      // Floating tier 1
      { x: 242,  y: 370, w: 120, h: 18 },
      { x: 547,  y: 350, w: 120, h: 18 },
      { x: 852,  y: 335, w: 120, h: 18 },
      { x: 1162, y: 320, w: 120, h: 18 },
      { x: 1472, y: 305, w: 120, h: 18 },
      { x: 1787, y: 295, w: 120, h: 18 },
      { x: 2102, y: 285, w: 120, h: 18 },
      { x: 2417, y: 280, w: 120, h: 18 },
      { x: 2737, y: 280, w: 120, h: 18 },
      { x: 3057, y: 280, w: 120, h: 18 },
      { x: 3382, y: 285, w: 120, h: 18 },
      { x: 3720, y: 310, w: 130, h: 18 },
      { x: 4140, y: 330, w: 130, h: 18 },
      // Floating tier 2
      { x: 470,  y: 260, w: 100, h: 18 },
      { x: 775,  y: 245, w: 100, h: 18 },
      { x: 1090, y: 240, w: 100, h: 18 },
      { x: 1400, y: 230, w: 100, h: 18 },
      { x: 1720, y: 225, w: 100, h: 18 },
      { x: 2040, y: 220, w: 100, h: 18 },
      { x: 2355, y: 218, w: 100, h: 18 },
      // Tier 3 (very high)
      { x: 700,  y: 200, w: 90,  h: 18 },
      { x: 1020, y: 195, w: 90,  h: 18 },
    ],
    enemyDefs: [
      { type: 'fire',     x: 355,  y: 450 },
      { type: 'envelope', x: 553,  y: 306 },
      { type: 'scooter',  x: 660,  y: 450 },
      { type: 'fire',     x: 476,  y: 216 },
      { type: 'onion',    x: 970,  y: 450 },
      { type: 'envelope', x: 781,  y: 201 },
      { type: 'fire',     x: 1168, y: 276 },
      { type: 'scooter',  x: 1285, y: 450 },
      { type: 'envelope', x: 1478, y: 261 },
      { type: 'fire',     x: 1600, y: 450 },
      { type: 'scooter',  x: 1793, y: 251 },
      { type: 'fire',     x: 1915, y: 450 },
      { type: 'envelope', x: 2108, y: 241 },
      { type: 'scooter',  x: 2230, y: 450 },
      { type: 'fire',     x: 2423, y: 236 },
      { type: 'envelope', x: 2550, y: 450 },
      { type: 'scooter',  x: 2743, y: 236 },
      { type: 'fire',     x: 2870, y: 450 },
      { type: 'envelope', x: 3063, y: 236 },
      { type: 'scooter',  x: 3200, y: 450 },
      { type: 'fire',     x: 3840, y: 450 },
      { type: 'envelope', x: 4260, y: 450 },
    ],
    powerupDefs: [
      { type: 'chili',  x: 258,  y: 342 },
      { type: 'chili',  x: 1484, y: 277 },  // before 90px pit 5 — essential
      { type: 'mega',   x: 1025, y: 167 },  // tier 3 reward
      { type: 'garlic', x: 2743, y: 252 },
      { type: 'chili',  x: 3393, y: 257 },  // before 95px pit
    ],
    coinDefs: [
      { x: 80,   y: 470 }, { x: 335, y: 470 },
      { x: 558,  y: 320 }, { x: 480, y: 230 },
      { x: 640,  y: 470 }, { x: 705, y: 170 },
      { x: 870,  y: 470 }, { x: 785, y: 215 },
      { x: 1030, y: 165 }, { x: 1168, y: 290 },
      { x: 1265, y: 470 }, { x: 1408, y: 200 },
      { x: 1490, y: 275 }, { x: 1580, y: 470 },
      { x: 1795, y: 265 }, { x: 1725, y: 195 },
      { x: 1895, y: 470 }, { x: 2046, y: 190 },
      { x: 2110, y: 255 }, { x: 2210, y: 470 },
      { x: 2361, y: 188 }, { x: 2425, y: 250 },
      { x: 2550, y: 470 }, { x: 2745, y: 250 },
      { x: 2870, y: 470 }, { x: 3065, y: 250 },
      { x: 3195, y: 470 }, { x: 3515, y: 470 },
      { x: 3840, y: 470 }, { x: 4270, y: 470 },
    ],
    questionBoxDefs: [],
    warpPipes: [],
    goalX: 4450,
  },

  // ── LEVEL 10 ─────────────────────────────────────────────────────────────
  // 12 pits, hardest mix, all enemy types, 100-110px gaps in places
  {
    width: 5000,
    bgIndex: 3,
    platforms: [
      // Ground segments — 12 pits, increasingly brutal
      { x: 0,    y: 510, w: 230, h: 60 },
      { x: 305,  y: 510, w: 225, h: 60 },  // pit 1: 75px
      { x: 605,  y: 510, w: 225, h: 60 },  // pit 2: 75px (gap from 530)
      { x: 905,  y: 510, w: 225, h: 60 },  // pit 3: 80px (gap from 830)
      { x: 1215, y: 510, w: 225, h: 60 },  // pit 4: 85px (gap from 1130)
      { x: 1540, y: 510, w: 225, h: 60 },  // pit 5: 90px (gap from 1440) ← chili
      { x: 1870, y: 510, w: 225, h: 60 },  // pit 6: 90px (gap from 1765)
      { x: 2210, y: 510, w: 225, h: 60 },  // pit 7: 95px (gap from 2095)
      { x: 2560, y: 510, w: 225, h: 60 },  // pit 8: 100px (gap from 2435) ← chili
      { x: 2920, y: 510, w: 225, h: 60 },  // pit 9: 100px (gap from 2785)
      { x: 3285, y: 510, w: 225, h: 60 },  // pit 10: 100px (gap from 3145)
      { x: 3655, y: 510, w: 225, h: 60 },  // pit 11: 110px (gap from 3510) ← chili
      { x: 4035, y: 510, w: 225, h: 60 },  // pit 12: 110px (gap from 3880)
      { x: 4410, y: 510, w: 200, h: 60 },
      { x: 4790, y: 510, w: 210, h: 60 },  // final ledge (goal here)
      // Floating tier 1
      { x: 232,  y: 365, w: 120, h: 18 },
      { x: 532,  y: 345, w: 120, h: 18 },
      { x: 832,  y: 330, w: 120, h: 18 },
      { x: 1132, y: 315, w: 120, h: 18 },
      { x: 1442, y: 300, w: 120, h: 18 },
      { x: 1767, y: 285, w: 120, h: 18 },
      { x: 2097, y: 275, w: 120, h: 18 },
      { x: 2437, y: 265, w: 125, h: 18 },
      { x: 2787, y: 260, w: 125, h: 18 },
      { x: 3147, y: 255, w: 125, h: 18 },
      { x: 3512, y: 250, w: 125, h: 18 },
      { x: 3882, y: 245, w: 125, h: 18 },
      { x: 4330, y: 300, w: 130, h: 18 },
      { x: 4710, y: 340, w: 130, h: 18 },
      // Floating tier 2
      { x: 460,  y: 255, w: 100, h: 18 },
      { x: 760,  y: 240, w: 100, h: 18 },
      { x: 1060, y: 235, w: 100, h: 18 },
      { x: 1370, y: 225, w: 100, h: 18 },
      { x: 1690, y: 215, w: 100, h: 18 },
      { x: 2010, y: 210, w: 100, h: 18 },
      { x: 2360, y: 205, w: 100, h: 18 },
      { x: 2710, y: 200, w: 100, h: 18 },
      { x: 3070, y: 200, w: 100, h: 18 },
      // Tier 3 (very high — expert route)
      { x: 690,  y: 195, w: 90,  h: 18 },
      { x: 990,  y: 185, w: 90,  h: 18 },
      { x: 1300, y: 180, w: 90,  h: 18 },
      { x: 1620, y: 175, w: 90,  h: 18 },
    ],
    enemyDefs: [
      { type: 'onion',    x: 345,  y: 450 },
      { type: 'fire',     x: 538,  y: 301 },
      { type: 'scooter',  x: 645,  y: 450 },
      { type: 'envelope', x: 466,  y: 211 },
      { type: 'fire',     x: 838,  y: 286 },
      { type: 'onion',    x: 945,  y: 450 },
      { type: 'envelope', x: 696,  y: 151 },
      { type: 'scooter',  x: 1138, y: 271 },
      { type: 'fire',     x: 1255, y: 450 },
      { type: 'envelope', x: 1066, y: 191 },
      { type: 'scooter',  x: 1448, y: 256 },
      { type: 'fire',     x: 1580, y: 450 },
      { type: 'envelope', x: 1373, y: 181 },
      { type: 'onion',    x: 1773, y: 241 },
      { type: 'fire',     x: 1910, y: 450 },
      { type: 'scooter',  x: 2103, y: 231 },
      { type: 'envelope', x: 2250, y: 450 },
      { type: 'fire',     x: 2016, y: 166 },
      { type: 'onion',    x: 2443, y: 221 },
      { type: 'scooter',  x: 2600, y: 450 },
      { type: 'envelope', x: 2366, y: 161 },
      { type: 'fire',     x: 2793, y: 216 },
      { type: 'onion',    x: 2960, y: 450 },
      { type: 'scooter',  x: 3153, y: 211 },
      { type: 'fire',     x: 3325, y: 450 },
      { type: 'envelope', x: 3518, y: 206 },
      { type: 'scooter',  x: 3695, y: 450 },
      { type: 'fire',     x: 3888, y: 201 },
      { type: 'envelope', x: 4075, y: 450 },
      { type: 'onion',    x: 4450, y: 450 },
      { type: 'scooter',  x: 4830, y: 450 },
    ],
    powerupDefs: [
      { type: 'chili',  x: 248,  y: 337 },
      { type: 'chili',  x: 1454, y: 272 },  // before 90px pit 5 — essential
      { type: 'mega',   x: 1000, y: 157 },  // tier 3 reward
      { type: 'chili',  x: 2449, y: 237 },  // before 100px pit 8 — essential
      { type: 'garlic', x: 2720, y: 172 },  // tier 2 reward
      { type: 'chili',  x: 3524, y: 222 },  // before 110px pit 11 — essential
      { type: 'mega',   x: 3895, y: 217 },  // tier 1 late reward
    ],
    coinDefs: [
      { x: 80,   y: 470 }, { x: 325, y: 470 },
      { x: 542,  y: 315 }, { x: 470, y: 225 },
      { x: 625,  y: 470 }, { x: 694, y: 165 },
      { x: 763,  y: 210 }, { x: 855, y: 470 },
      { x: 838,  y: 300 }, { x: 998, y: 155 },
      { x: 965,  y: 470 }, { x: 1068, y: 205 },
      { x: 1145, y: 285 }, { x: 1255, y: 470 },
      { x: 1308, y: 150 }, { x: 1376, y: 195 },
      { x: 1455, y: 270 }, { x: 1580, y: 470 },
      { x: 1628, y: 145 }, { x: 1695, y: 185 },
      { x: 1775, y: 255 }, { x: 1910, y: 470 },
      { x: 2018, y: 180 }, { x: 2105, y: 245 },
      { x: 2250, y: 470 }, { x: 2364, y: 175 },
      { x: 2445, y: 235 }, { x: 2600, y: 470 },
      { x: 2715, y: 170 }, { x: 2795, y: 230 },
      { x: 2960, y: 470 }, { x: 3076, y: 170 },
      { x: 3157, y: 225 }, { x: 3325, y: 470 },
      { x: 3522, y: 220 }, { x: 3695, y: 470 },
      { x: 3892, y: 215 }, { x: 4075, y: 470 },
      { x: 4450, y: 470 }, { x: 4830, y: 470 },
    ],
    questionBoxDefs: [],
    warpPipes: [],
    goalX: 4850,
  },
]

export function getLevel(index: number): LevelData {
  return LEVELS[index % LEVELS.length]
}

export function getLevelCount(): number {
  return LEVELS.length
}
