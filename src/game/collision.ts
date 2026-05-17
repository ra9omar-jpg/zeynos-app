import type { Player, Enemy, Platform, Collectible, PowerupItem, Projectile } from './types';
import { INVINCIBILITY_FRAMES } from './constants';

// ---------------------------------------------------------------------------
// Basic AABB overlap
// ---------------------------------------------------------------------------

export function rectsOverlap(
  ax: number, ay: number, aw: number, ah: number,
  bx: number, by: number, bw: number, bh: number,
): boolean {
  return ax < bx + bw && ax + aw > bx && ay < by + bh && ay + ah > by;
}

// ---------------------------------------------------------------------------
// Internal helper — kill player (lose a life, grant invincibility)
// ---------------------------------------------------------------------------

function killPlayer(player: Player): void {
  if (player.invincibilityTimer > 0) return;
  player.lives -= 1;
  player.invincibilityTimer = INVINCIBILITY_FRAMES;
  player.animState = 'hurt';
  if (player.lives <= 0) {
    player.dead = true;
    player.animState = 'dead';
  }
}

// ---------------------------------------------------------------------------
// Player <-> Platforms
//
// Nintendo-style rules:
//   - 'ground'    : solid from top. Also blocks horizontal movement (side collision).
//   - 'platform'  : one-way — player can jump through from below, lands on top.
//   - 'hazard'    : kills player on top contact.
//
// For top resolution we find the best candidate (smallest gap between
// prevBottom and plat.y) so junctions between two platforms are handled
// cleanly instead of snapping to whichever comes first in the array.
// ---------------------------------------------------------------------------

export function resolvePlayerPlatform(player: Player, platforms: Platform[]): void {
  player.onGround = false;

  // ---- Vertical (top) resolution ----------------------------------------
  // Collect all platforms the player overlaps while falling, pick the best.

  let bestPlatform: Platform | null = null;
  let bestGap = Infinity;

  for (const plat of platforms) {
    if (!rectsOverlap(
      player.x, player.y, player.width, player.height,
      plat.x, plat.y, plat.width, plat.height,
    )) continue;

    // One-way platforms: only resolve when player moves downward.
    if (plat.type !== 'ground') {
      if (player.vy < 0) continue; // jumping up — pass through
    }

    // Skip upward movement for ground too (don't snap to ceiling).
    if (player.vy < 0) continue;

    const playerBottom = player.y + player.height;
    const prevBottom   = playerBottom - player.vy;

    // 12 px tolerance handles fast falls without tunnelling.
    if (prevBottom <= plat.y + 12) {
      const gap = Math.abs(prevBottom - plat.y);
      if (gap < bestGap) {
        bestGap = gap;
        bestPlatform = plat;
      }
    }
  }

  if (bestPlatform !== null) {
    if (bestPlatform.type === 'hazard') {
      killPlayer(player);
      return;
    }
    player.y = bestPlatform.y - player.height;
    player.vy = 0;
    player.onGround = true;
  }

  // ---- Horizontal (side) resolution — ground platforms only ---------------
  // Run after vertical so the player is already pushed to the correct Y,
  // which avoids false positives when walking onto a platform from above.

  for (const plat of platforms) {
    if (plat.type !== 'ground') continue;
    if (!rectsOverlap(
      player.x, player.y, player.width, player.height,
      plat.x, plat.y, plat.width, plat.height,
    )) continue;

    // Skip if the player is sitting on top of this exact platform — that
    // case is already resolved vertically and shouldn't be counted as a
    // side hit.
    if (player.onGround && player.y + player.height <= plat.y + 1) continue;

    const overlapRight = (player.x + player.width) - plat.x;
    const overlapLeft  = (plat.x + plat.width) - player.x;

    if (overlapRight < overlapLeft) {
      // Player hit the left face of the platform.
      player.x  = plat.x - player.width;
      player.vx = 0;
    } else {
      // Player hit the right face of the platform.
      player.x  = plat.x + plat.width;
      player.vx = 0;
    }
  }
}

// ---------------------------------------------------------------------------
// Enemy <-> Platforms  (top-only, same best-candidate logic)
// ---------------------------------------------------------------------------

export function resolveEnemyPlatforms(enemy: Enemy, platforms: Platform[]): void {
  enemy.onGround = false;

  let bestPlatform: Platform | null = null;
  let bestGap = Infinity;

  for (const plat of platforms) {
    if (plat.type === 'hazard') continue; // hazards don't stop enemies
    if (!rectsOverlap(
      enemy.x, enemy.y, enemy.width, enemy.height,
      plat.x, plat.y, plat.width, plat.height,
    )) continue;

    if (enemy.vy < 0) continue; // moving up — skip

    const enemyBottom = enemy.y + enemy.height;
    const prevBottom  = enemyBottom - enemy.vy;

    if (prevBottom <= plat.y + 12) {
      const gap = Math.abs(prevBottom - plat.y);
      if (gap < bestGap) {
        bestGap = gap;
        bestPlatform = plat;
      }
    }
  }

  if (bestPlatform !== null) {
    enemy.y = bestPlatform.y - enemy.height;
    enemy.vy = 0;
    enemy.onGround = true;
  }
}

// ---------------------------------------------------------------------------
// Player <-> Enemy
//
// Stomp: player must be falling (vy > 2), player's bottom must land within
// the top 40 % of the enemy, and the player's centre must be above the
// enemy's centre.  This matches how Mario-style stomps feel — deliberate
// drops register, side-grazes do not.
// ---------------------------------------------------------------------------

export function checkPlayerEnemyCollision(
  player: Player,
  enemy: Enemy,
): 'stomp' | 'hurt' | 'none' {
  if (!enemy.alive) return 'none';

  if (!rectsOverlap(
    player.x, player.y, player.width, player.height,
    enemy.x, enemy.y, enemy.width, enemy.height,
  )) return 'none';

  const playerBottom  = player.y + player.height;
  const enemyTopThird = enemy.y + enemy.height * 0.4; // top 40 % of enemy

  if (
    player.vy > 2 &&                                     // must be falling fast enough
    playerBottom > enemy.y &&                            // bottom has crossed enemy top
    playerBottom < enemyTopThird + 16 &&                 // within stomp range
    player.y < enemy.y + enemy.height * 0.5             // player centre above enemy centre
  ) {
    return 'stomp';
  }

  if (player.invincibilityTimer > 0) return 'none';

  return 'hurt';
}

// ---------------------------------------------------------------------------
// Player <-> Collectible
// ---------------------------------------------------------------------------

export function checkPlayerCollectible(player: Player, coll: Collectible): boolean {
  if (coll.collected) return false;
  return rectsOverlap(
    player.x, player.y, player.width, player.height,
    coll.x, coll.y, coll.width, coll.height,
  );
}

// ---------------------------------------------------------------------------
// Player <-> Powerup item
// ---------------------------------------------------------------------------

export function checkPlayerPowerup(player: Player, item: PowerupItem): boolean {
  if (item.collected) return false;
  return rectsOverlap(
    player.x, player.y, player.width, player.height,
    item.x, item.y, item.width, item.height,
  );
}

// ---------------------------------------------------------------------------
// Projectile <-> Player
//
// 4 px inset on the projectile and 8 px inset on the player give a slightly
// forgiving hitbox so near-misses feel fair.
// ---------------------------------------------------------------------------

export function checkProjectilePlayer(proj: Projectile, player: Player): boolean {
  if (!proj.alive) return false;
  return rectsOverlap(
    proj.x + 2,    proj.y + 2,    proj.width - 4,  proj.height - 4,
    player.x + 4,  player.y + 4,  player.width - 8, player.height - 8,
  );
}
