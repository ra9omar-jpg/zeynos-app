import type { InputState } from './types'

export function createInput(): InputState {
  return { left: false, right: false, jump: false, jumpConsumed: false, jumpJustPressed: false, down: false, fire: false }
}

export function attachKeyboard(state: InputState): () => void {
  function down(e: KeyboardEvent) {
    if (e.code === 'ArrowLeft' || e.code === 'KeyA') state.left = true
    if (e.code === 'ArrowRight' || e.code === 'KeyD') state.right = true
    if (e.code === 'Space' || e.code === 'ArrowUp' || e.code === 'KeyW') {
      if (!state.jump) { state.jumpConsumed = false; state.jumpJustPressed = true }
      state.jump = true
    }
    if (e.code === 'ArrowDown' || e.code === 'KeyS') state.down = true
    if (e.code === 'KeyZ' || e.code === 'KeyX') state.fire = true
    if (e.code === 'Space') e.preventDefault()
  }
  function up(e: KeyboardEvent) {
    if (e.code === 'ArrowLeft' || e.code === 'KeyA') state.left = false
    if (e.code === 'ArrowRight' || e.code === 'KeyD') state.right = false
    if (e.code === 'Space' || e.code === 'ArrowUp' || e.code === 'KeyW') state.jump = false
    if (e.code === 'ArrowDown' || e.code === 'KeyS') state.down = false
    if (e.code === 'KeyZ' || e.code === 'KeyX') state.fire = false
  }
  window.addEventListener('keydown', down)
  window.addEventListener('keyup', up)
  return () => { window.removeEventListener('keydown', down); window.removeEventListener('keyup', up) }
}

export function setLeft(state: InputState, v: boolean): void {
  state.left = v
}

export function setRight(state: InputState, v: boolean): void {
  state.right = v
}

export function setJump(state: InputState, v: boolean): void {
  if (v && !state.jump) state.jumpConsumed = false
  state.jump = v
}

export function setDown(state: InputState, v: boolean): void {
  state.down = v
}

export function setFire(state: InputState, v: boolean): void {
  state.fire = v
}
