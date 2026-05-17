import { describe, it, expect } from 'vitest'
import { overlaps, resolveTopCollision, clampCamera } from '../../game-v2/physics'

describe('overlaps', () => {
  it('returns true when rects overlap', () => {
    expect(overlaps({ x: 0, y: 0, w: 10, h: 10 }, { x: 5, y: 5, w: 10, h: 10 })).toBe(true)
  })

  it('returns false when rects are adjacent (touching, not overlapping)', () => {
    expect(overlaps({ x: 0, y: 0, w: 10, h: 10 }, { x: 10, y: 0, w: 10, h: 10 })).toBe(false)
  })

  it('returns false when rects are apart', () => {
    expect(overlaps({ x: 0, y: 0, w: 10, h: 10 }, { x: 20, y: 20, w: 10, h: 10 })).toBe(false)
  })
})

describe('resolveTopCollision', () => {
  const plat = { x: 100, y: 200, w: 100, h: 20 }

  it('snaps player to top of platform when falling through', () => {
    // prevPY=150 → bottom was at 198 (above plat.y=200); now py=205 → overlaps
    const result = resolveTopCollision(110, 205, 32, 48, 150, 3, plat)
    expect(result).not.toBeNull()
    expect(result!.py).toBe(200 - 48)
    expect(result!.vy).toBe(0)
  })

  it('returns null when player approaches from below', () => {
    // prevPY=210 → bottom was at 258 (below plat.y); vy<0 (rising) → null
    const result = resolveTopCollision(110, 195, 32, 48, 210, -3, plat)
    expect(result).toBeNull()
  })

  it('returns null when no horizontal overlap', () => {
    const result = resolveTopCollision(0, 205, 32, 48, 195, 3, plat)
    expect(result).toBeNull()
  })

  it('returns null when player is rising (vy < 0)', () => {
    const result = resolveTopCollision(110, 205, 32, 48, 195, -5, plat)
    expect(result).toBeNull()
  })
})

describe('clampCamera', () => {
  it('does not go below 0', () => {
    expect(clampCamera(-10, 2000)).toBe(0)
  })

  it('does not exceed levelWidth - GAME_WIDTH', () => {
    expect(clampCamera(5000, 2000)).toBe(2000 - 390)
  })

  it('passes through valid values', () => {
    expect(clampCamera(300, 2000)).toBe(300)
  })
})
