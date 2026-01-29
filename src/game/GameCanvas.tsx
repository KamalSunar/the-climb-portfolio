import { Canvas } from '@react-three/fiber';
import OrthoCameraRig from './camera/OrthoCameraRig';
import World from './world/World';

const BACKGROUND_COLOR = '#0e0f14';
export const WORLD_PPU = 100;

function GameCanvas() {
  return (
    <div className="game-canvas">
      <Canvas orthographic gl={{ antialias: true }}>
        <color attach="background" args={[BACKGROUND_COLOR]} />
        <OrthoCameraRig />
        <World />
      </Canvas>
    </div>
  );
}

export default GameCanvas;
