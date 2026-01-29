import { useEffect, useRef } from 'react';
import { create } from 'zustand';

const MOVE_SPEED = 4;

const keyMap: Record<string, 'left' | 'right'> = {
  ArrowLeft: 'left',
  ArrowRight: 'right',
  a: 'left',
  A: 'left',
  d: 'right',
  D: 'right',
};

export type PlayerControls = {
  left: boolean;
  right: boolean;
};

export type PlayerState = {
  x: number;
  setX: (x: number) => void;
  moveBy: (dx: number) => void;
};

export const usePlayerStore = create<PlayerState>((set) => ({
  x: 0,
  setX: (x) => set({ x }),
  moveBy: (dx) => set((state) => ({ x: state.x + dx })),
}));

export function useKeyboardControls() {
  const controls = useRef<PlayerControls>({ left: false, right: false });

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const action = keyMap[event.key];
      if (!action) return;
      controls.current[action] = true;
    };

    const onKeyUp = (event: KeyboardEvent) => {
      const action = keyMap[event.key];
      if (!action) return;
      controls.current[action] = false;
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    };
  }, []);

  return controls;
}

export function getMoveDelta(controls: PlayerControls, dt: number) {
  const direction = Number(controls.right) - Number(controls.left);
  return direction * MOVE_SPEED * dt;
}
