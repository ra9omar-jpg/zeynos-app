import type {
  Player,
  Enemy,
  EnemySpawn,
  Collectible,
  CollectibleSpawn,
  PowerupItem,
  PowerupItemType,
  PowerupSpawn,
  QuestionBlock,
  QuestionBlockSpawn,
  GoalFlag,
  Projectile,
  Particle,
  FloatingText,
  RainDrop,
  InputState,
  GameData,
} from './types';

import {
  GRAVITY,
  JUMP_STRENGTH,
  MOVE_SPEED,
  CHILI_SPEED_MULT,
  MEGA_SCALE,
  PLAYER_WIDTH,
  PLAYER_HEIGHT,
  PLAYER_START_X,
  PLAYER_START_Y,
  INVINCIBILITY_FRAMES,
  CHILI_DURATION,
  MEGA_DURATION,
  MAX_LIVES,
  SCORE_COIN,
  SCORE_REVIEW,
  SCORE_ENEMY,
  SCORE_BOSS,
  GAME_WIDTH,
  GAME_HEIGHT,
  CAMERA_LEAD_RATIO,
  SCREEN_SHAKE_DECAY,
  RAIN_DROPS,
  BOSS_HP,
  BOSS_WIDTH,
  BOSS_HEIGHT,
  C,
} from './constants';

import {
  rectsOverlap,
  resolvePlayerPlatform,
  resolveEnemyPlatforms,
  checkPlayerEnemyCollision,
  checkPlayerCollectible,
  checkPlayerPowerup,
  checkProjectilePlayer,
} from './collision';

import { updateMovingPlatforms } from './entities';

// ---------------------------------------------------------------------------
// Extra physics state per player (not in the Player type — stored externally)
// ---------------------------------------------------------------------------

interface PlayerPhysicsExt {
  coyoteFrames: number;    // counts down from 8 after leaving ground
  jumpBufferFrames: number; // counts down from 10 after jump pressed mid-air
  wasOnGround: boolean;    // ground state from previous frame
}

const playerPhysicsMap = new WeakMap<Player, PlayerPhysicsExt>();

function getPhysicsExt(player: Player): PlayerPhysicsExt {
  let ext = playerPhysicsMap.get(player);
  if (!ext) {
    ext = { coyoteFrames: 0, jumpBufferFrames: 0, wasOnGround: false };
    playerPhysicsMap.set(player, ext);
  }
  return ext;
}

// ---------------------------------------------------------------------------
// Dimensions per enemy type
// ---------------------------------------------------------------------------

function enemySize(type: Enemy['type']): { w: number; h: number } {
  switch (type) {
    case 'boss':         return { w: BOSS_WIDTH, h: BOSS_HEIGHT };
    case 'chiliDemon':   return { w: 36, h: 52 };
    case 'pizzaScooter': return { w: 48, h: 36 };
    case 'badReview':    return { w: 32, h: 32 };
    case 'dressingThief':return { w: 30, h: 46 };
    default:             return { w: 32, h: 38 }; // coldFries
  }
}

// ---------------------------------------------------------------------------
// Spawn helpers
// ---------------------------------------------------------------------------

export function createPlayer(): Player {
  return {
    x: PLAYER_START_X,
    y: PLAYER_START_Y,
    width: PLAYER_WIDTH,
    height: PLAYER_HEIGHT,
    baseWidth: PLAYER_WIDTH,
    baseHeight: PLAYER_HEIGHT,
    vx: 0,
    vy: 0,
    lives: MAX_LIVES,
    score: 0,
    coins: 0,
    reviewsCollected: 0,
    powerup: 'none',
    powerupTimer: 0,
    invincibilityTimer: 0,
    animState: 'idle',
    facingRight: true,
    onGround: false,
    animFrame: 0,
    animTimer: 0,
    dead: false,
    comboCount: 0,
    comboTimer: 0,
  };
}

export function spawnEnemiesFromLevel(
  spawns: EnemySpawn[],
  nextId: () => number,
): Enemy[] {
  return spawns.map((s) => {
    const { w, h } = enemySize(s.type);
    const hp = s.type === 'boss' ? BOSS_HP : 1;
    return {
      id: nextId(),
      type: s.type,
      x: s.x,
      y: s.y,
      width: w,
      height: h,
      vx: s.type === 'pizzaScooter' ? 3 : 1.2,
      vy: 0,
      hp,
      maxHp: hp,
      alive: true,
      direction: -1 as const,
      animFrame: 0,
      animTimer: 0,
      patrolLeft: s.patrolLeft,
      patrolRight: s.patrolRight,
      shootTimer: 0,
      jumpTimer: 0,
      onGround: false,
    };
  });
}

export function spawnCollectiblesFromLevel(
  spawns: CollectibleSpawn[],
  nextId: () => number,
): Collectible[] {
  return spawns.map((s) => ({
    id: nextId(),
    type: s.type,
    x: s.x,
    y: s.y,
    width: s.type === 'secretSauce' ? 24 : 20,
    height: s.type === 'secretSauce' ? 24 : 20,
    collected: false,
    animFrame: 0,
    animTimer: 0,
  }));
}

export function spawnPowerupsFromLevel(
  spawns: PowerupSpawn[],
  nextId: () => number,
): PowerupItem[] {
  return spawns.map((s) => ({
    id: nextId(),
    type: s.type,
    x: s.x,
    y: s.y,
    width: 28,
    height: 28,
    collected: false,
    emerging: false,
    emergeY: s.y,
    targetY: s.y,
  }));
}

export function spawnQuestionBlocksFromLevel(
  spawns: QuestionBlockSpawn[],
  nextId: () => number,
): QuestionBlock[] {
  return spawns.map((s) => ({
    id: nextId(),
    x: s.x,
    y: s.y,
    width: 32,
    height: 32,
    used: false,
    bumpTimer: 0,
    reward: s.reward,
  }));
}

export function createGoalFlag(goalX: number): GoalFlag {
  return {
    x: goalX,
    poleTopY: 200,
    poleBottomY: 460,
    flagY: 200,
    reached: false,
    animTimer: 0,
    playerAtPole: false,
  };
}

export function createRain(): RainDrop[] {
  const drops: RainDrop[] = [];
  for (let i = 0; i < RAIN_DROPS; i++) {
    drops.push({
      x: Math.random() * GAME_WIDTH,
      y: Math.random() * GAME_HEIGHT,
      speed: 6 + Math.random() * 6,
      length: 10 + Math.random() * 14,
    });
  }
  return drops;
}

// ---------------------------------------------------------------------------
// Particle helpers
// ---------------------------------------------------------------------------

function spawnParticles(
  data: GameData,
  x: number,
  y: number,
  count: number,
  color: string,
  speed = 3,
): void {
  for (let i = 0; i < count; i++) {
    const angle = (Math.PI * 2 * i) / count + Math.random() * 0.5;
    const s = speed * (0.5 + Math.random());
    data.particles.push({
      x,
      y,
      vx: Math.cos(angle) * s,
      vy: Math.sin(angle) * s - 1,
      life: 40 + Math.random() * 20,
      maxLife: 60,
      color,
      size: 3 + Math.random() * 3,
    });
  }
}

function spawnFloatingText(
  data: GameData,
  x: number,
  y: number,
  text: string,
  color: string,
): void {
  data.floatingTexts.push({
    id: data.nextId++,
    x,
    y,
    text,
    color,
    life: 60,
    maxLife: 60,
  });
}

// ---------------------------------------------------------------------------
// Player update
// ---------------------------------------------------------------------------

function updatePlayer(player: Player, input: InputState, data: GameData, dt: number): void {
  if (player.dead) return;
  // While sliding down the goal pole, physics is handled by updateGoalFlag
  if (player.animState === 'goalSlide') return;

  const ext = getPhysicsExt(player);
  const speedMult = player.powerup === 'chili' ? CHILI_SPEED_MULT : 1;
  const speed = MOVE_SPEED * speedMult;

  // ------------------------------------------------------------------
  // Coyote time: track how long since we left the ground
  // ------------------------------------------------------------------
  const wasOnGroundThisFrame = ext.wasOnGround;

  if (wasOnGroundThisFrame && !player.onGround) {
    // Just walked off a ledge — start coyote timer
    ext.coyoteFrames = 8;
  } else if (player.onGround) {
    ext.coyoteFrames = 0;
  } else if (ext.coyoteFrames > 0) {
    ext.coyoteFrames--;
  }

  ext.wasOnGround = player.onGround;

  // ------------------------------------------------------------------
  // Jump buffer: remember recent jump presses so they fire on landing
  // ------------------------------------------------------------------
  if (input.jumpJustPressed) {
    ext.jumpBufferFrames = 10;
  } else if (ext.jumpBufferFrames > 0) {
    ext.jumpBufferFrames--;
  }

  // ------------------------------------------------------------------
  // Jumping — allowed when on ground OR within coyote window
  // Also fires a buffered jump the moment the player lands
  // ------------------------------------------------------------------
  const canJump = player.onGround || ext.coyoteFrames > 0;

  if (canJump && ext.jumpBufferFrames > 0) {
    player.vy = JUMP_STRENGTH;
    player.onGround = false;
    ext.coyoteFrames = 0;
    ext.jumpBufferFrames = 0;
  }

  // ------------------------------------------------------------------
  // Variable jump height: cut upward velocity if button released early
  // ------------------------------------------------------------------
  if (!input.jump && player.vy < -4) {
    player.vy *= 0.75;
  }

  // ------------------------------------------------------------------
  // Horizontal movement — smooth acceleration instead of instant speed
  // ------------------------------------------------------------------
  const left  = input.left;
  const right = input.right;

  if (left)  player.facingRight = false;
  if (right) player.facingRight = true;

  const targetVx = left ? -speed : right ? speed : 0;
  const accel = player.onGround ? 0.8 : 0.4; // less air control
  player.vx += (targetVx - player.vx) * accel;

  // Friction when no directional input
  if (!left && !right) {
    player.vx *= player.onGround ? 0.75 : 0.92;
    if (Math.abs(player.vx) < 0.1) player.vx = 0;
  }

  // ------------------------------------------------------------------
  // Gravity — steeper when falling for a crisper arc
  // ------------------------------------------------------------------
  if (player.vy > 0) {
    player.vy += GRAVITY * 1.5; // faster fall
  } else {
    player.vy += GRAVITY;
  }
  // Clamp terminal velocity
  player.vy = Math.min(player.vy, 16);

  // ------------------------------------------------------------------
  // Apply velocity
  // ------------------------------------------------------------------
  player.x += player.vx;
  player.y += player.vy;

  // World bounds (left edge)
  if (player.x < 0) {
    player.x = 0;
    player.vx = 0;
  }
  // Right bound is level width — engine checks this separately

  // Platform collision — also sets player.onGround
  resolvePlayerPlatform(player, data.platforms);

  // ------------------------------------------------------------------
  // Mega scale — adjust y so the bottom stays in the same place
  // ------------------------------------------------------------------
  if (player.powerup === 'mega') {
    const newH = Math.floor(PLAYER_HEIGHT * MEGA_SCALE);
    const newW = Math.floor(PLAYER_WIDTH  * MEGA_SCALE);
    if (player.width !== newW || player.height !== newH) {
      // First frame of mega — grow upward so bottom stays in place
      const dy = newH - player.height;
      player.y -= dy;
      player.width  = newW;
      player.height = newH;
    }
  } else {
    if (player.width !== PLAYER_WIDTH || player.height !== PLAYER_HEIGHT) {
      // Mega just expired — restore bottom position then shrink
      const dy = player.height - PLAYER_HEIGHT;
      player.y += dy;
      player.width  = PLAYER_WIDTH;
      player.height = PLAYER_HEIGHT;
    }
  }

  // Invincibility countdown
  if (player.invincibilityTimer > 0) player.invincibilityTimer--;

  // Combo timer countdown
  if (player.comboTimer > 0) {
    player.comboTimer--;
    if (player.comboTimer <= 0) {
      player.comboCount = 0;
    }
  }

  // Powerup timers
  if (player.powerup !== 'none' && player.powerupTimer > 0) {
    player.powerupTimer--;
    if (player.powerupTimer <= 0) {
      player.powerup = 'none';
    }
  }

  // ------------------------------------------------------------------
  // Animation state
  // ------------------------------------------------------------------
  if (player.invincibilityTimer > 0 && player.animState !== 'dead') {
    // Only show 'hurt' flash for the first 30 frames of invincibility
    if (player.invincibilityTimer > INVINCIBILITY_FRAMES - 30) {
      player.animState = 'hurt';
    } else if (!player.onGround) {
      player.animState = 'jump'; // covers both jump and fall
    } else if (Math.abs(player.vx) >= 0.5) {
      player.animState = 'run';
    } else {
      player.animState = 'idle';
    }
  } else if (!player.onGround) {
    player.animState = 'jump'; // 'jump' used for both ascending and falling
  } else if (Math.abs(player.vx) >= 0.5) {
    player.animState = 'run';
  } else {
    player.animState = 'idle';
  }

  // ------------------------------------------------------------------
  // Anim frame cycling
  // ------------------------------------------------------------------
  player.animTimer++;
  const frameSpeed = player.animState === 'run' ? 6 : 10;
  if (player.animTimer >= frameSpeed) {
    player.animTimer = 0;
    const maxFrames = player.animState === 'run' ? 4 : 2;
    player.animFrame = (player.animFrame + 1) % maxFrames;
  }
}

// ---------------------------------------------------------------------------
// Camera update
// ---------------------------------------------------------------------------

function updateCamera(data: GameData): void {
  const player = data.player;

  // Target: player offset 35 % from the left edge of the viewport
  const targetCamX = player.x - GAME_WIDTH * 0.35;

  // Smooth lerp toward target
  data.camera.x += (targetCamX - data.camera.x) * 0.1;

  // Clamp to level bounds
  data.camera.x = Math.max(0, Math.min(data.camera.x, data.levelWidth - GAME_WIDTH));
}

// ---------------------------------------------------------------------------
// Enemy update
// ---------------------------------------------------------------------------

function updateEnemy(enemy: Enemy, data: GameData): void {
  if (!enemy.alive) return;

  // Gravity
  enemy.vy += GRAVITY;
  if (enemy.vy > 18) enemy.vy = 18;

  // Patrol movement
  enemy.x += enemy.vx * enemy.direction;
  enemy.y += enemy.vy;

  // Platform collision
  resolveEnemyPlatforms(enemy, data.platforms);

  // Turn at patrol edges
  if (enemy.x <= enemy.patrolLeft) {
    enemy.x = enemy.patrolLeft;
    enemy.direction = 1;
  } else if (enemy.x + enemy.width >= enemy.patrolRight) {
    enemy.x = enemy.patrolRight - enemy.width;
    enemy.direction = -1;
  }

  // ChiliDemon shoots projectiles
  if (enemy.type === 'chiliDemon') {
    enemy.shootTimer--;
    if (enemy.shootTimer <= 0) {
      enemy.shootTimer = 120 + Math.floor(Math.random() * 60);
      const proj: Projectile = {
        id: data.nextId++,
        x: enemy.x + enemy.width * 0.5 - 5,
        y: enemy.y + enemy.height * 0.5 - 5,
        vx: enemy.direction * 4,
        vy: -2,
        width: 10,
        height: 10,
        fromEnemy: true,
        alive: true,
      };
      data.projectiles.push(proj);
    }
  }

  // Boss jumps periodically
  if (enemy.type === 'boss' && enemy.onGround) {
    enemy.jumpTimer--;
    if (enemy.jumpTimer <= 0) {
      enemy.jumpTimer = 90 + Math.floor(Math.random() * 60);
      enemy.vy = JUMP_STRENGTH * 0.8;
    }
  }

  // Animation
  enemy.animTimer++;
  if (enemy.animTimer >= 8) {
    enemy.animTimer = 0;
    enemy.animFrame = (enemy.animFrame + 1) % 2;
  }
}

// ---------------------------------------------------------------------------
// Projectile update
// ---------------------------------------------------------------------------

function updateProjectiles(data: GameData): void {
  for (const proj of data.projectiles) {
    if (!proj.alive) continue;
    proj.x += proj.vx;
    proj.y += proj.vy;
    proj.vy += GRAVITY * 0.3;

    // Kill if off screen
    if (
      proj.x < data.camera.x - 100 ||
      proj.x > data.camera.x + GAME_WIDTH + 100 ||
      proj.y > GAME_HEIGHT + 100
    ) {
      proj.alive = false;
    }

    // Kill if hits platform
    for (const plat of data.platforms) {
      if (plat.type === 'hazard') continue;
      if (rectsOverlap(proj.x, proj.y, proj.width, proj.height,
                        plat.x, plat.y, plat.width, plat.height)) {
        proj.alive = false;
        spawnParticles(data, proj.x + proj.width / 2, proj.y + proj.height / 2, 5, C.chiliRed, 2);
      }
    }
  }

  // Prune dead projectiles (keep list manageable)
  if (data.projectiles.length > 200) {
    data.projectiles = data.projectiles.filter((p) => p.alive);
  }
}

// ---------------------------------------------------------------------------
// Collectible update (simple bob animation)
// ---------------------------------------------------------------------------

function updateCollectibles(data: GameData): void {
  for (const coll of data.collectibles) {
    if (coll.collected) continue;
    coll.animTimer++;
    if (coll.animTimer >= 12) {
      coll.animTimer = 0;
      coll.animFrame = (coll.animFrame + 1) % 4;
    }
  }
}

// ---------------------------------------------------------------------------
// Rain update
// ---------------------------------------------------------------------------

function updateRain(data: GameData): void {
  for (const drop of data.rain) {
    drop.y += drop.speed;
    drop.x -= drop.speed * 0.2;
    if (drop.y > GAME_HEIGHT + 20) {
      drop.y = -drop.length;
      drop.x = Math.random() * GAME_WIDTH;
    }
    if (drop.x < -20) {
      drop.x = GAME_WIDTH;
    }
  }
}

// ---------------------------------------------------------------------------
// QuestionBlock update
// ---------------------------------------------------------------------------

function updateQuestionBlocks(data: GameData): void {
  const player = data.player;
  for (const block of data.questionBlocks) {
    if (block.used) {
      // Bump animation decay
      if (block.bumpTimer > 0) block.bumpTimer--;
      continue;
    }

    // Detect player hitting block from below:
    // player top hits block bottom while moving upward
    if (
      player.vy < 0 && // moving up
      player.x + player.width > block.x + 4 &&
      player.x < block.x + block.width - 4 &&
      player.y <= block.y + block.height &&
      player.y >= block.y
    ) {
      block.used = true;
      block.bumpTimer = 15;
      player.vy = Math.max(player.vy, 1); // bounce player back down slightly

      // Spawn reward
      if (block.reward === 'coin') {
        player.score += SCORE_COIN;
        player.coins++;
        data.totalCoins++;
        // Floating coin particle burst
        for (let i = 0; i < 5; i++) {
          data.particles.push({
            x: block.x + block.width / 2,
            y: block.y,
            vx: (Math.random() - 0.5) * 4,
            vy: -4 - Math.random() * 3,
            life: 30,
            maxLife: 30,
            color: '#facc15',
            size: 8,
          });
        }
        data.floatingTexts.push({
          id: data.nextId++,
          x: block.x + block.width / 2,
          y: block.y - 20,
          text: '+' + SCORE_COIN,
          color: '#facc15',
          life: 50,
          maxLife: 50,
        });
      } else if (block.reward === 'coins3') {
        player.score += SCORE_COIN * 3;
        player.coins += 3;
        data.totalCoins += 3;
        data.floatingTexts.push({
          id: data.nextId++,
          x: block.x + block.width / 2,
          y: block.y - 20,
          text: '+30',
          color: '#facc15',
          life: 50,
          maxLife: 50,
        });
      } else {
        // Spawn powerup item emerging from block
        data.powerupItems.push({
          id: data.nextId++,
          type: block.reward as PowerupItemType,
          x: block.x + (block.width - 28) / 2,
          y: block.y,
          width: 28,
          height: 28,
          collected: false,
          emerging: true,
          emergeY: block.y,
          targetY: block.y - 40,
        });
      }
    }
  }
}

// ---------------------------------------------------------------------------
// Emerging powerup animation
// ---------------------------------------------------------------------------

function updateEmergingPowerups(data: GameData): void {
  for (const item of data.powerupItems) {
    if (item.collected) continue;
    if (item.emerging) {
      item.y -= 1;
      if (item.y <= item.targetY) {
        item.emerging = false;
      }
    }
  }
}

// ---------------------------------------------------------------------------
// GoalFlag update
// ---------------------------------------------------------------------------

function updateGoalFlag(data: GameData): void {
  const flag = data.goalFlag;
  const player = data.player;

  if (!flag.reached) {
    // Check if player reaches pole x
    if (player.x + player.width >= flag.x - 20 && player.x <= flag.x + 20) {
      flag.reached = true;
      flag.playerAtPole = true;
      player.animState = 'goalSlide';
      player.vx = 0;
      player.vy = 2; // slide down pole
      player.x = flag.x - player.width / 2;
    }
  } else {
    // Flag drops
    if (flag.flagY < flag.poleBottomY - 30) {
      flag.flagY += 4;
    }
    // Player slides down pole
    if (flag.playerAtPole && player.y + player.height < flag.poleBottomY) {
      player.y += 3;
      player.vy = 0;
      player.vx = 0;
    } else if (flag.playerAtPole) {
      flag.playerAtPole = false;
      flag.animTimer = 60; // wait before level complete
    }
    // After animation, trigger level complete
    if (!flag.playerAtPole && flag.animTimer > 0) {
      flag.animTimer--;
      if (flag.animTimer === 0) {
        // Save highscore
        const stored = parseInt(localStorage.getItem('kebab-kongen-highscore') ?? '0', 10);
        if (player.score > stored) {
          localStorage.setItem('kebab-kongen-highscore', String(player.score));
          data.highscore = player.score;
        }
        data.state = 'levelComplete';
      }
    }
  }
}

// ---------------------------------------------------------------------------
// Stomp helper — handles combo tracking and score
// ---------------------------------------------------------------------------

function handleStomp(data: GameData, enemy: Enemy): void {
  const player = data.player;
  enemy.hp--;
  player.vy = -8; // stomp bounce

  // Combo tracking: each stomp within 90 frames of the previous counts
  if (player.comboTimer > 0) {
    player.comboCount++;
  } else {
    player.comboCount = 1;
  }
  player.comboTimer = 90;

  const baseScore = enemy.type === 'boss' ? SCORE_BOSS : SCORE_ENEMY;
  const comboBonus = player.comboCount > 1 ? player.comboCount * 25 : 0;
  const scoreGain = baseScore + comboBonus;

  player.score += scoreGain;
  spawnParticles(data, enemy.x + enemy.width / 2, enemy.y, 10, C.kebabOrange, 4);
  spawnFloatingText(data, enemy.x, enemy.y - 20, `+${scoreGain}`, C.sauceYellow);

  if (player.comboCount > 1) {
    spawnFloatingText(data, enemy.x, enemy.y - 44, `COMBO x${player.comboCount}!`, C.neonPink);
  }

  if (enemy.hp <= 0) {
    enemy.alive = false;
    data.screenShake = enemy.type === 'boss' ? 20 : 6;
    spawnParticles(data, enemy.x + enemy.width / 2, enemy.y + enemy.height / 2, 20, C.chiliRed, 5);
  }
}

// ---------------------------------------------------------------------------
// Hurt player helper (shared between enemy & projectile collisions)
// ---------------------------------------------------------------------------

function hurtPlayer(data: GameData): void {
  const player = data.player;
  if (player.invincibilityTimer > 0) return;
  if (player.powerup === 'star') return; // star = full invincibility
  if (player.powerup === 'shield') {
    player.powerup = 'none';
    player.powerupTimer = 0;
    player.invincibilityTimer = INVINCIBILITY_FRAMES;
    spawnParticles(data, player.x + player.width / 2, player.y + player.height / 2, 10, C.neonBlue, 4);
    spawnFloatingText(data, player.x, player.y - 20, 'SHIELD!', C.neonBlue);
    return;
  }
  player.lives--;
  player.invincibilityTimer = INVINCIBILITY_FRAMES;
  data.screenShake = 12;
  spawnParticles(data, player.x + player.width / 2, player.y + player.height / 2, 12, C.chiliRed, 4);
  if (player.lives <= 0) {
    player.dead = true;
    player.animState = 'dead';
  } else {
    player.animState = 'hurt';
  }
}

// ---------------------------------------------------------------------------
// Main update function
// ---------------------------------------------------------------------------

export function updateGame(data: GameData, input: InputState, deltaTime: number): void {
  if (data.state !== 'playing') {
    // Handle menu/pause inputs
    if (input.pauseJustPressed) {
      if (data.state === 'paused') data.state = 'playing';
      input.pauseJustPressed = false;
    }
    input.jumpJustPressed  = false;
    input.enterJustPressed = false;
    return;
  }

  // ------------------------------------------------------------------
  // 1. Consume one-shot inputs AFTER logic that needs them (cleared below)
  // ------------------------------------------------------------------

  // Pause toggle
  if (input.pauseJustPressed) {
    data.state = 'paused';
    input.pauseJustPressed = false;
    return;
  }

  // ------------------------------------------------------------------
  // 1b. Moving platforms
  // ------------------------------------------------------------------
  // Update moving platform positions before physics runs so collision
  // resolution always uses the current frame's platform coordinates.
  updateMovingPlatforms(data.platforms);

  // ------------------------------------------------------------------
  // 2. Player update
  // ------------------------------------------------------------------
  updatePlayer(data.player, input, data, deltaTime);

  // ------------------------------------------------------------------
  // 3. Camera
  // ------------------------------------------------------------------
  updateCamera(data);

  // ------------------------------------------------------------------
  // 4. Enemies
  // ------------------------------------------------------------------
  for (const enemy of data.enemies) {
    updateEnemy(enemy, data);
  }

  // ------------------------------------------------------------------
  // 5. Projectiles
  // ------------------------------------------------------------------
  updateProjectiles(data);

  // ------------------------------------------------------------------
  // 6. Collectibles animation
  // ------------------------------------------------------------------
  updateCollectibles(data);

  // ------------------------------------------------------------------
  // 6b. QuestionBlocks
  // ------------------------------------------------------------------
  updateQuestionBlocks(data);

  // ------------------------------------------------------------------
  // 6c. Emerging powerup animations
  // ------------------------------------------------------------------
  updateEmergingPowerups(data);

  // ------------------------------------------------------------------
  // 7. Collision — player <-> enemies
  // ------------------------------------------------------------------
  const player = data.player;

  if (!player.dead) {
    for (const enemy of data.enemies) {
      if (!enemy.alive) continue;

      // Star powerup: any contact kills enemy (no hop requirement)
      if (player.powerup === 'star') {
        if (rectsOverlap(
          player.x, player.y, player.width, player.height,
          enemy.x, enemy.y, enemy.width, enemy.height,
        )) {
          handleStomp(data, enemy);
          continue;
        }
      }

      const result = checkPlayerEnemyCollision(player, enemy);
      if (result === 'stomp') {
        handleStomp(data, enemy);
      } else if (result === 'hurt') {
        hurtPlayer(data);
      }
    }

    // Collision — player <-> projectiles
    for (const proj of data.projectiles) {
      if (!proj.fromEnemy) continue;
      if (checkProjectilePlayer(proj, player)) {
        proj.alive = false;
        hurtPlayer(data);
      }
    }

    // Collision — player <-> collectibles
    for (const coll of data.collectibles) {
      if (checkPlayerCollectible(player, coll)) {
        coll.collected = true;
        let gain = SCORE_COIN;
        let color: string = C.sauceYellow;
        if (coll.type === 'review') {
          gain = SCORE_REVIEW;
          color = C.saladGreen;
          player.reviewsCollected++;
          spawnFloatingText(data, coll.x, coll.y - 20, '+100 REVIEW', color);
        } else if (coll.type === 'secretSauce') {
          gain = SCORE_REVIEW * 3;
          color = C.neonPink;
          spawnFloatingText(data, coll.x, coll.y - 20, '+300 SAUCE!', color);
        } else {
          player.coins++;
          data.totalCoins++;
          spawnFloatingText(data, coll.x, coll.y - 20, `+${gain}`, color);
        }
        player.score += gain;
        spawnParticles(data, coll.x + coll.width / 2, coll.y + coll.height / 2, 8, color, 3);
      }
    }

    // Collision — player <-> powerup items
    for (const item of data.powerupItems) {
      if (item.emerging) continue; // cannot collect while still emerging
      if (checkPlayerPowerup(player, item)) {
        item.collected = true;
        player.powerup = item.type;
        const durations: Record<string, number> = {
          chili: CHILI_DURATION,
          mega:  MEGA_DURATION,
          shield: INVINCIBILITY_FRAMES * 3,
          ayran: INVINCIBILITY_FRAMES * 2,
          star: 480,
        };
        player.powerupTimer = durations[item.type] ?? CHILI_DURATION;
        // Ayran restores a life
        if (item.type === 'ayran' && player.lives < MAX_LIVES) {
          player.lives++;
          spawnFloatingText(data, item.x, item.y - 30, '+1 LIV!', C.neonBlue);
        }
        spawnParticles(data, item.x + item.width / 2, item.y + item.height / 2, 14, C.neonPink, 5);
        spawnFloatingText(data, item.x, item.y - 20, item.type.toUpperCase() + '!', C.neonPink);
      }
    }
  }

  // ------------------------------------------------------------------
  // 8. Particles & floating texts
  // ------------------------------------------------------------------
  for (const p of data.particles) {
    p.x += p.vx;
    p.y += p.vy;
    p.vy += 0.15; // micro gravity on particles
    p.life--;
  }
  data.particles = data.particles.filter((p) => p.life > 0);

  for (const ft of data.floatingTexts) {
    ft.y -= 0.8;
    ft.life--;
  }
  data.floatingTexts = data.floatingTexts.filter((ft) => ft.life > 0);

  // ------------------------------------------------------------------
  // 9. Screen shake decay
  // ------------------------------------------------------------------
  data.screenShake *= SCREEN_SHAKE_DECAY;
  if (Math.abs(data.screenShake) < 0.1) data.screenShake = 0;

  // ------------------------------------------------------------------
  // 10. Rain
  // ------------------------------------------------------------------
  if (data.hasRain) {
    updateRain(data);
  }

  // ------------------------------------------------------------------
  // 11. Powerup timer is already handled inside updatePlayer above
  // ------------------------------------------------------------------

  // ------------------------------------------------------------------
  // 12. Goal flag animation and level-complete trigger
  // ------------------------------------------------------------------
  if (!player.dead) {
    updateGoalFlag(data);
  }

  // ------------------------------------------------------------------
  // 13. Player fell off the bottom of the world
  // ------------------------------------------------------------------
  if (player.y > GAME_HEIGHT + 80 && !player.dead) {
    player.lives--;
    data.screenShake = 16;
    if (player.lives <= 0) {
      player.dead = true;
      player.animState = 'dead';
      data.state = 'gameOver';
    } else {
      // Respawn at start
      player.x = PLAYER_START_X;
      player.y = PLAYER_START_Y;
      player.vx = 0;
      player.vy = 0;
      player.invincibilityTimer = INVINCIBILITY_FRAMES;
      player.animState = 'hurt';
      // Reset physics extension on respawn
      const ext = getPhysicsExt(player);
      ext.coyoteFrames = 0;
      ext.jumpBufferFrames = 0;
      ext.wasOnGround = false;
    }
  }

  // ------------------------------------------------------------------
  // 14. Game over from lives reaching zero (other sources)
  // ------------------------------------------------------------------
  if (player.dead && data.state === 'playing') {
    data.state = 'gameOver';
  }

  // ------------------------------------------------------------------
  // 15. Time elapsed
  // ------------------------------------------------------------------
  data.timeElapsed = (Date.now() - data.levelStartTime) / 1000;

  // ------------------------------------------------------------------
  // 16. Highscore (only write when score improves — localStorage is synchronous)
  // ------------------------------------------------------------------
  if (player.score > data.highscore) {
    data.highscore = player.score;
    localStorage.setItem('kebab-kongen-highscore', String(player.score));
  }

  // ------------------------------------------------------------------
  // 17. Clear one-shot flags (engine has consumed them)
  // ------------------------------------------------------------------
  input.jumpJustPressed  = false;
  input.enterJustPressed = false;
  // pauseJustPressed already cleared above
}
