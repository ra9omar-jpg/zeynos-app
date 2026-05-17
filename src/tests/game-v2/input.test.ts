import { describe, it, expect } from 'vitest'
import { createInputState, attachInputListeners, consumeJump, mergeTouchInput } from '../../game-v2/input'

describe('createInputState', () => {
  it('starts with all inputs false', () => {
    const s = createInputState()
    expect(s.left).toBe(false)
    expect(s.right).toBe(false)
    expect(s.jump).toBe(false)
    expect(s.jumpJustPressed).toBe(false)
  })
})

describe('attachInputListeners', () => {
  it('sets left on ArrowLeft keydown and clears on keyup', () => {
    const s = createInputState()
    const detach = attachInputListeners(s)
    window.dispatchEvent(new KeyboardEvent('keydown', { code: 'ArrowLeft' }))
    expect(s.left).toBe(true)
    window.dispatchEvent(new KeyboardEvent('keyup', { code: 'ArrowLeft' }))
    expect(s.left).toBe(false)
    detach()
  })

  it('sets right on KeyD keydown and clears on keyup', () => {
    const s = createInputState()
    const detach = attachInputListeners(s)
    window.dispatchEvent(new KeyboardEvent('keydown', { code: 'KeyD' }))
    expect(s.right).toBe(true)
    window.dispatchEvent(new KeyboardEvent('keyup', { code: 'KeyD' }))
    expect(s.right).toBe(false)
    detach()
  })

  it('sets jump and jumpJustPressed on Space (non-repeat)', () => {
    const s = createInputState()
    const detach = attachInputListeners(s)
    window.dispatchEvent(new KeyboardEvent('keydown', { code: 'Space', repeat: false }))
    expect(s.jump).toBe(true)
    expect(s.jumpJustPressed).toBe(true)
    detach()
  })

  it('does not set jumpJustPressed on key repeat', () => {
    const s = createInputState()
    const detach = attachInputListeners(s)
    window.dispatchEvent(new KeyboardEvent('keydown', { code: 'Space', repeat: false }))
    consumeJump(s)
    window.dispatchEvent(new KeyboardEvent('keydown', { code: 'Space', repeat: true }))
    expect(s.jumpJustPressed).toBe(false)
    detach()
  })

  it('clears jump on Space keyup', () => {
    const s = createInputState()
    const detach = attachInputListeners(s)
    window.dispatchEvent(new KeyboardEvent('keydown', { code: 'Space', repeat: false }))
    window.dispatchEvent(new KeyboardEvent('keyup', { code: 'Space' }))
    expect(s.jump).toBe(false)
    detach()
  })
})

describe('consumeJump', () => {
  it('clears jumpJustPressed', () => {
    const s = createInputState()
    s.jumpJustPressed = true
    consumeJump(s)
    expect(s.jumpJustPressed).toBe(false)
  })
})

describe('mergeTouchInput', () => {
  it('returns keyboard reference when no touch active', () => {
    const kb = createInputState()
    kb.left = true
    const result = mergeTouchInput(kb, undefined)
    expect(result).toBe(kb)
  })

  it('ORs touch and keyboard inputs', () => {
    const kb = createInputState()
    kb.left = true
    const touch = { left: false, right: true, jump: false, jumpJustPressed: false }
    const result = mergeTouchInput(kb, touch)
    expect(result.left).toBe(true)
    expect(result.right).toBe(true)
  })
})
