import type { InputState } from './types'

export function createInputState(): InputState {
  return { left: false, right: false, jump: false, jumpJustPressed: false }
}

export function consumeJump(state: InputState): void {
  state.jumpJustPressed = false
}

export function attachInputListeners(state: InputState): () => void {
  const onKeyDown = (e: KeyboardEvent) => {
    if (e.code === 'ArrowLeft' || e.code === 'KeyA') state.left = true
    if (e.code === 'ArrowRight' || e.code === 'KeyD') state.right = true
    if (
      (e.code === 'ArrowUp' || e.code === 'KeyW' || e.code === 'Space') &&
      !e.repeat
    ) {
      state.jump = true
      state.jumpJustPressed = true
    }
  }

  const onKeyUp = (e: KeyboardEvent) => {
    if (e.code === 'ArrowLeft' || e.code === 'KeyA') state.left = false
    if (e.code === 'ArrowRight' || e.code === 'KeyD') state.right = false
    if (e.code === 'ArrowUp' || e.code === 'KeyW' || e.code === 'Space') {
      state.jump = false
    }
  }

  window.addEventListener('keydown', onKeyDown)
  window.addEventListener('keyup', onKeyUp)

  return () => {
    window.removeEventListener('keydown', onKeyDown)
    window.removeEventListener('keyup', onKeyUp)
  }
}

export function mergeTouchInput(
  keyboard: InputState,
  touch: { left: boolean; right: boolean; jump: boolean; jumpJustPressed: boolean } | undefined,
): InputState {
  if (!touch || (!touch.left && !touch.right && !touch.jump && !touch.jumpJustPressed)) {
    return keyboard
  }
  return {
    left: keyboard.left || touch.left,
    right: keyboard.right || touch.right,
    jump: keyboard.jump || touch.jump,
    jumpJustPressed: keyboard.jumpJustPressed || touch.jumpJustPressed,
  }
}
