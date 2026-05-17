import {
  Enemy,
  EnemySpawn,
  Platform,
  Player,
  Projectile,
  Particle,
  FloatingText,
  RainDrop,
  QuestionBlock,
  QuestionBlockSpawn,
} from './types';
import { GRAVITY, GAME_HEIGHT, C } from './constants';

// ---------------------------------------------------------------------------
// Size + HP tables
// ---------------------------------------------------------------------------

const ENEMY_SIZE: Record<string, { width: number; height: number }> = {
  coldFries:    { width: 32, height: 28 },
  badReview:    { width: 24, height: 24 },
  dressingThief:{ width: 24, height: 36 },
  chiliDemon:   { width: 32, height: 36 },
  pizzaScooter: { width: 48, height: 32 },
  boss:         { width: 56, height: 72 },
};

const ENEMY_HP: Record<string, number> = {
  coldFries:    1,
  badReview:    1,
  dressingThief:1,
  chiliDemon:   2,
  pizzaScooter: 3,
  boss:         5,
};

// ---------------------------------------------------------------------------
// Enemy creation
// ---------------------------------------------------------------------------

export function createEnemy(spawn: EnemySpawn, id: number): Enemy {
  const { width, height } = ENEMY_SIZE[spawn.type];
  const hp = ENEMY_HP[spawn.type];
  return {
    id,
    type: spawn.type,
    x: spawn.x,
    y: spawn.y,
    width,
    height,
    vx: spawn.type === 'dressingThief' ? 2.5 : spawn.type === 'pizzaScooter' ? 5.5 : 1.5,
    vy: 0,
    hp,
    maxHp: hp,
    alive: true,
    direction: 1,
    animFrame: 0,
    animTimer: 0,
    patrolLeft: spawn.patrolLeft,
    patrolRight: spawn.patrolRight,
    shootTimer: 0,
    jumpTimer: 0,
    onGround: false,
  };
}

// ---------------------------------------------------------------------------
// Question block creation
// ---------------------------------------------------------------------------

export function createQuestionBlock(spawn: QuestionBlockSpawn, id: number): QuestionBlock {
  return {
    id,
    x: spawn.x,
    y: spawn.y,
    width: 32,
    height: 32,
    used: false,
    bumpTimer: 0,
    reward: spawn.reward,
  };
}

// ---------------------------------------------------------------------------
// Moving platform update
// ---------------------------------------------------------------------------

export function updateMovingPlatforms(platforms: Platform[]): void {
  for (const plat of platforms) {
    if (!plat.moveStartX && !plat.moveStartY) continue; // not a moving platform

    if (plat.moveAxisY && plat.moveStartY !== undefined && plat.moveEndY !== undefined) {
      // Vertical movement
      plat.movePhase = (plat.movePhase ?? 0) + (plat.moveSpeed ?? 1) * 0.02;
      plat.y = plat.moveStartY + (Math.sin(plat.movePhase) * 0.5 + 0.5) * (plat.moveEndY - plat.moveStartY);
    } else if (plat.moveStartX !== undefined && plat.moveEndX !== undefined) {
      // Horizontal movement
      plat.movePhase = (plat.movePhase ?? 0) + (plat.moveSpeed ?? 1) * 0.02;
      plat.x = plat.moveStartX + (Math.sin(plat.movePhase) * 0.5 + 0.5) * (plat.moveEndX - plat.moveStartX);
    }
  }
}

// ---------------------------------------------------------------------------
// Platform collision helper
// ---------------------------------------------------------------------------

export function applyGravityAndLand(
  entity: { x: number; y: number; vx: number; vy: number; width: number; height: number; onGround: boolean },
  platforms: Platform[],
): void {
  entity.vy += GRAVITY;

  entity.y += entity.vy;
  entity.x += entity.vx;

  // Reset onGround before checking — set true only when a landing is detected
  entity.onGround = false;

  for (const p of platforms) {
    if (p.type === 'hazard') continue;

    const left   = entity.x;
    const right  = entity.x + entity.width;
    const bottom = entity.y + entity.height;
    const top    = entity.y;

    const pLeft   = p.x;
    const pRight  = p.x + p.width;
    const pTop    = p.y;
    const pBottom = p.y + p.height;

    const overlapX = right > pLeft && left < pRight;

    // Landing on top
    if (
      overlapX &&
      entity.vy >= 0 &&
      bottom >= pTop &&
      bottom <= pTop + entity.vy + GRAVITY + 4 &&
      top < pTop
    ) {
      entity.y = pTop - entity.height;
      entity.vy = 0;
      entity.onGround = true;
    }

    // Hitting the ceiling
    if (
      overlapX &&
      entity.vy < 0 &&
      top <= pBottom &&
      top >= pBottom + entity.vy - 4 &&
      bottom > pBottom
    ) {
      entity.y = pBottom;
      entity.vy = 0;
    }
  }

  // World floor
  const floor = GAME_HEIGHT - 80;
  if (entity.y + entity.height >= floor) {
    entity.y = floor - entity.height;
    entity.vy = 0;
    entity.onGround = true;
  }
}

// ---------------------------------------------------------------------------
// Ground-ahead detection — prevents enemies from walking off platform edges
// ---------------------------------------------------------------------------

function hasGroundAhead(enemy: Enemy, platforms: Platform[], direction: number): boolean {
  const checkX = direction > 0
    ? enemy.x + enemy.width + 2
    : enemy.x - 2;
  const checkY = enemy.y + enemy.height + 1;

  for (const p of platforms) {
    if (p.type === 'hazard') continue;
    if (
      checkX >= p.x &&
      checkX <= p.x + p.width &&
      checkY >= p.y &&
      checkY <= p.y + p.height + 10
    ) {
      return true;
    }
  }

  // Also treat the world floor as ground
  if (checkY >= GAME_HEIGHT - 80) return true;

  return false;
}

// ---------------------------------------------------------------------------
// Shared patrol turn helper (boundary-based)
// ---------------------------------------------------------------------------

function patrolTurn(enemy: Enemy): void {
  if (enemy.x <= enemy.patrolLeft) {
    enemy.x = enemy.patrolLeft;
    enemy.direction = 1;
    enemy.vx = Math.abs(enemy.vx);
  } else if (enemy.x + enemy.width >= enemy.patrolRight) {
    enemy.x = enemy.patrolRight - enemy.width;
    enemy.direction = -1;
    enemy.vx = -Math.abs(enemy.vx);
  }
}

// Patrol turn that also checks for edge drop — reverses before walking off
function patrolTurnSafe(enemy: Enemy, platforms: Platform[]): void {
  // First do boundary check
  patrolTurn(enemy);

  // Then check edge: if onGround and no platform ahead, reverse
  if (enemy.onGround && !hasGroundAhead(enemy, platforms, enemy.direction)) {
    enemy.direction = (enemy.direction * -1) as 1 | -1;
    enemy.vx = enemy.direction * Math.abs(enemy.vx);
  }
}

// ---------------------------------------------------------------------------
// Enemy update
// ---------------------------------------------------------------------------

export function updateEnemy(
  enemy: Enemy,
  platforms: Platform[],
  player: Player,
  projectiles: Projectile[],
  nextId: () => number,
): void {
  enemy.animTimer++;

  switch (enemy.type) {

    // -----------------------------------------------------------------------
    case 'coldFries': {
      enemy.vx = enemy.direction * 1.5;
      applyGravityAndLand(enemy, platforms);
      patrolTurnSafe(enemy, platforms);
      break;
    }

    // -----------------------------------------------------------------------
    case 'badReview': {
      // Only approach if player is within 400px; stop and hover in place otherwise
      const dx = player.x - enemy.x;
      const dist = Math.abs(dx);

      if (dist <= 400) {
        const approachSpeed = 0.5;
        enemy.vx = (dx > 0 ? 1 : -1) * approachSpeed;
        enemy.direction = (dx >= 0 ? 1 : -1) as 1 | -1;
      } else {
        enemy.vx = 0;
      }

      enemy.vy = Math.sin(enemy.animTimer * 0.05) * 2.5;

      enemy.x += enemy.vx;
      enemy.y += enemy.vy;

      // Keep within patrol bounds
      if (enemy.x <= enemy.patrolLeft) {
        enemy.x = enemy.patrolLeft;
        enemy.direction = 1;
        enemy.vx = Math.abs(enemy.vx);
      } else if (enemy.x + enemy.width >= enemy.patrolRight) {
        enemy.x = enemy.patrolRight - enemy.width;
        enemy.direction = -1;
        enemy.vx = -Math.abs(enemy.vx);
      }
      break;
    }

    // -----------------------------------------------------------------------
    case 'dressingThief': {
      // shootTimer is repurposed as flee-timer here
      // When flee-timer > 0: run away from player for 60 frames
      if (enemy.shootTimer > 0) {
        enemy.shootTimer--;
        const fleeDx = enemy.x - player.x;
        const fleeDir = (fleeDx >= 0 ? 1 : -1) as 1 | -1;
        enemy.direction = fleeDir;
        enemy.vx = fleeDir * 3.5;
      } else {
        enemy.vx = enemy.direction * 2.5;
      }

      applyGravityAndLand(enemy, platforms);
      patrolTurnSafe(enemy, platforms);
      break;
    }

    // -----------------------------------------------------------------------
    case 'chiliDemon': {
      enemy.vx = enemy.direction * 1.5;

      // Hop periodically
      enemy.jumpTimer++;
      if (enemy.jumpTimer >= 90 && enemy.onGround) {
        enemy.vy = -10;
        enemy.jumpTimer = 0;
      }

      applyGravityAndLand(enemy, platforms);
      patrolTurn(enemy);

      // Shoot aimed projectile at player every 180 frames
      enemy.shootTimer++;
      if (enemy.shootTimer >= 180) {
        enemy.shootTimer = 0;
        const cdx = player.x + player.width / 2 - (enemy.x + enemy.width / 2);
        const cdy = player.y + player.height / 2 - (enemy.y + enemy.height / 2);
        const cdist = Math.sqrt(cdx * cdx + cdy * cdy) || 1;
        const speed = 4;
        projectiles.push(
          createProjectile(
            enemy.x + enemy.width / 2 - 4,
            enemy.y + enemy.height / 2 - 4,
            (cdx / cdist) * speed,
            (cdy / cdist) * speed,
            true,
            nextId(),
          ),
        );
      }
      break;
    }

    // -----------------------------------------------------------------------
    case 'pizzaScooter': {
      // Scooter hovers at spawn y — no gravity applied
      // animFrame stores spawn y (set once on first tick via animTimer guard)
      if (enemy.animTimer === 1) {
        // Store spawn y in jumpTimer (int slot available)
        enemy.jumpTimer = enemy.y;
      }

      enemy.vx = enemy.direction * 5.5;
      enemy.x += enemy.vx;

      // Restore hover y every frame
      enemy.y = enemy.jumpTimer;

      // Boundary turn
      patrolTurn(enemy);
      break;
    }

    // -----------------------------------------------------------------------
    case 'boss': {
      // Determine phase based on HP
      // animFrame >= 100 means rage-flash mode (transition effect, 30 frames)
      const isRageFlash = enemy.animFrame >= 100;
      const phase2 = enemy.hp <= 2;

      // Check for phase transition: when HP drops to 2, trigger rage flash
      // We detect this by watching for HP change — use jumpTimer as phase-tracked HP
      // jumpTimer starts at 0; once it equals 2 and phase is newly entered we flag
      if (phase2 && enemy.jumpTimer !== 2 && !isRageFlash) {
        // Entering phase 2 — start rage flash
        enemy.jumpTimer = 2;
        enemy.animFrame = 100; // rage flash marker
      }

      if (isRageFlash) {
        // Count down rage flash using shootTimer overflow slot
        // Use animTimer mod to tick down: 30 frames of rage visual
        if (enemy.animTimer % 1 === 0) {
          enemy.animFrame++;
        }
        if (enemy.animFrame >= 130) {
          // Rage flash done — return to normal animation cycling
          enemy.animFrame = 0;
        }
      }

      // Phase speeds and timings
      const patrolSpeed   = phase2 ? 3.5 : 2.0;
      const shootInterval = phase2 ? 60  : 120;
      const projSpeed     = phase2 ? 6   : 5;

      enemy.vx = enemy.direction * patrolSpeed;

      // Jump cycle using animTimer modulo
      const bossJumpCycle = phase2 ? 120 : 240;
      if (enemy.animTimer % bossJumpCycle === 0 && enemy.onGround) {
        enemy.vy = -12;
      }

      applyGravityAndLand(enemy, platforms);
      patrolTurn(enemy);

      // Shoot projectile(s) at player
      enemy.shootTimer++;
      if (enemy.shootTimer >= shootInterval) {
        enemy.shootTimer = 0;
        const bdx = player.x + player.width / 2 - (enemy.x + enemy.width / 2);
        const bdy = player.y + player.height / 2 - (enemy.y + enemy.height / 2);

        if (phase2) {
          // Boss fase 2: twin projectiles at slight spread angles
          const angles = [-0.2, 0.2];
          for (const spread of angles) {
            const angle = Math.atan2(bdy, bdx) + spread;
            const spd = projSpeed;
            const proj = createProjectile(
              enemy.x + enemy.width / 2,
              enemy.y + enemy.height / 3,
              Math.cos(angle) * spd,
              Math.sin(angle) * spd,
              true,
              nextId(),
            );
            projectiles.push(proj);
          }
        } else {
          // Phase 1: single aimed projectile
          const bdist = Math.sqrt(bdx * bdx + bdy * bdy) || 1;
          projectiles.push(
            createProjectile(
              enemy.x + enemy.width / 2 - 4,
              enemy.y + enemy.height / 2 - 4,
              (bdx / bdist) * projSpeed,
              (bdy / bdist) * projSpeed,
              true,
              nextId(),
            ),
          );
        }
      }
      break;
    }
  }

  // Advance animation frame every 8 ticks (skip when boss is in rage-flash)
  if (enemy.type !== 'boss' || enemy.animFrame < 100) {
    if (enemy.animTimer % 8 === 0) {
      enemy.animFrame = (enemy.animFrame + 1) % 4;
    }
  }
}

// ---------------------------------------------------------------------------
// Projectile creation
// ---------------------------------------------------------------------------

export function createProjectile(
  x: number,
  y: number,
  vx: number,
  vy: number,
  fromEnemy: boolean,
  id: number,
): Projectile {
  return {
    id,
    x,
    y,
    vx,
    vy,
    width: 8,
    height: 8,
    fromEnemy,
    alive: true,
  };
}

// ---------------------------------------------------------------------------
// Particle helpers
// ---------------------------------------------------------------------------

function randomBetween(min: number, max: number): number {
  return min + Math.random() * (max - min);
}

export function createHitParticles(
  x: number,
  y: number,
  nextId: () => number,
): Particle[] {
  const particles: Particle[] = [];
  const colors = [C.kebabOrange, C.chiliRed, C.sauceYellow, C.kebabOrange, C.chiliRed];
  for (let i = 0; i < 12; i++) {
    const angle = (i / 12) * Math.PI * 2 + randomBetween(-0.3, 0.3);
    const speed = randomBetween(2, 6);
    particles.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      life: 30,
      maxLife: 30,
      color: colors[Math.floor(Math.random() * colors.length)],
      size: randomBetween(2, 5),
    });
  }
  return particles;
}

export function createPickupParticles(
  x: number,
  y: number,
  color: string,
  nextId: () => number,
): Particle[] {
  const particles: Particle[] = [];
  // Light variant: mix in white to lighten the given color
  const lightVariants = [color, C.garlicWhite, C.sauceYellow];
  for (let i = 0; i < 10; i++) {
    const angle = (i / 10) * Math.PI * 2 + randomBetween(-0.2, 0.2);
    const speed = randomBetween(1.5, 4.0);
    particles.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 1,
      life: 40,
      maxLife: 40,
      color: i % 2 === 0 ? color : lightVariants[Math.floor(Math.random() * lightVariants.length)],
      size: randomBetween(2, 4),
    });
  }
  return particles;
}

export function createDeathParticles(
  x: number,
  y: number,
  nextId: () => number,
): Particle[] {
  const particles: Particle[] = [];
  const colors = [C.chiliRed, C.kebabOrange, C.sauceYellow, C.brown, C.gray, C.chiliRed, C.kebabOrange];
  for (let i = 0; i < 20; i++) {
    const angle = (i / 20) * Math.PI * 2 + randomBetween(-0.4, 0.4);
    const speed = randomBetween(3, 8);
    particles.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      life: 50,
      maxLife: 50,
      color: colors[Math.floor(Math.random() * colors.length)],
      size: randomBetween(3, 7),
    });
  }
  return particles;
}

// ---------------------------------------------------------------------------
// Floating text
// ---------------------------------------------------------------------------

export function createFloatingText(
  x: number,
  y: number,
  text: string,
  color: string,
  id: number,
): FloatingText {
  return {
    id,
    x,
    y,
    text,
    color,
    life: 80,
    maxLife: 80,
  };
}

// ---------------------------------------------------------------------------
// Rain
// ---------------------------------------------------------------------------

export function createRainDrop(levelWidth: number): RainDrop {
  return {
    x: Math.random() * levelWidth,
    y: Math.random() * GAME_HEIGHT,
    speed: randomBetween(6, 12),
    length: randomBetween(10, 20),
  };
}

export function updateRain(rain: RainDrop[], levelWidth: number): void {
  for (const drop of rain) {
    // Diagonal: slightly to the right
    drop.x += drop.speed * 0.2;
    drop.y += drop.speed;

    if (drop.y > GAME_HEIGHT) {
      drop.y = -drop.length;
      drop.x = Math.random() * levelWidth;
      drop.speed = randomBetween(6, 12);
      drop.length = randomBetween(10, 20);
    }

    if (drop.x > levelWidth) {
      drop.x = 0;
    }
  }
}
