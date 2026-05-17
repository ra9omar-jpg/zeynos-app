import { describe, it, expect } from 'vitest'
import { LEVELS, getLevel } from '../../game-v2/levels'
import { GAME_WIDTH } from '../../game-v2/physics'

describe('LEVELS', () => {
  it('has exactly 3 levels', () => {
    expect(LEVELS).toHaveLength(3)
  })

  LEVELS.forEach((level, i) => {
    describe(`Level ${i + 1}`, () => {
      it('has a bgSrc string', () => {
        expect(typeof level.bgSrc).toBe('string')
        expect(level.bgSrc.length).toBeGreaterThan(0)
      })

      it('has goalX within level width and beyond game width', () => {
        expect(level.goalX).toBeLessThan(level.width)
        expect(level.goalX).toBeGreaterThan(GAME_WIDTH)
      })

      it('all enemy patrol bounds are within level width and left < right', () => {
        for (const spawn of level.enemySpawns) {
          expect(spawn.patrolLeft).toBeGreaterThanOrEqual(0)
          expect(spawn.patrolRight).toBeLessThanOrEqual(level.width)
          expect(spawn.patrolLeft).toBeLessThan(spawn.patrolRight)
        }
      })

      it('all platforms have positive dimensions', () => {
        for (const plat of level.platforms) {
          expect(plat.w).toBeGreaterThan(0)
          expect(plat.h).toBeGreaterThan(0)
        }
      })
    })
  })
})

describe('getLevel', () => {
  it('returns level by index', () => {
    expect(getLevel(0).id).toBe(1)
    expect(getLevel(2).id).toBe(3)
  })

  it('returns level 0 for out-of-bounds index', () => {
    expect(getLevel(99).id).toBe(1)
  })
})
