import type { InputState } from './types';

export function createInputState(): InputState {
  return {
    left: false,
    right: false,
    jump: false,
    jumpJustPressed: false,
    pause: false,
    pauseJustPressed: false,
    enter: false,
    enterJustPressed: false,
  };
}

export function attachInputListeners(state: InputState): () => void {
  function onKeyDown(e: KeyboardEvent): void {
    switch (e.code) {
      case 'ArrowLeft':
      case 'KeyA':
        state.left = true;
        break;
      case 'ArrowRight':
      case 'KeyD':
        state.right = true;
        break;
      case 'ArrowUp':
      case 'KeyW':
      case 'Space':
        state.jump = true;
        state.jumpJustPressed = true;
        break;
      case 'KeyP':
        state.pause = true;
        state.pauseJustPressed = true;
        break;
      case 'Enter':
        state.enter = true;
        state.enterJustPressed = true;
        break;
    }
  }

  function onKeyUp(e: KeyboardEvent): void {
    switch (e.code) {
      case 'ArrowLeft':
      case 'KeyA':
        state.left = false;
        break;
      case 'ArrowRight':
      case 'KeyD':
        state.right = false;
        break;
      case 'ArrowUp':
      case 'KeyW':
      case 'Space':
        state.jump = false;
        break;
      case 'KeyP':
        state.pause = false;
        break;
      case 'Enter':
        state.enter = false;
        break;
    }
  }

  window.addEventListener('keydown', onKeyDown);
  window.addEventListener('keyup', onKeyUp);

  return () => {
    window.removeEventListener('keydown', onKeyDown);
    window.removeEventListener('keyup', onKeyUp);
  };
}
