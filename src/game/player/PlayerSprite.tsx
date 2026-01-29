import { useEffect, useMemo } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { useTexture } from '@react-three/drei';
import * as THREE from 'three';
import { WORLD_PPU } from '../GameCanvas';
import testImageUrl from '../../assets/test.png';
import { getMoveDelta, useKeyboardControls, usePlayerStore } from './controls';

function PlayerSprite() {
  const baseTexture = useTexture(testImageUrl);
  const gl = useThree((state) => state.gl);
  const controls = useKeyboardControls();
  const x = usePlayerStore((state) => state.x);
  const moveBy = usePlayerStore((state) => state.moveBy);

  const texture = useMemo(() => {
    const cloned = baseTexture.clone();
    cloned.colorSpace = THREE.SRGBColorSpace;
    cloned.anisotropy = gl.capabilities.getMaxAnisotropy();
    cloned.needsUpdate = true;
    return cloned;
  }, [baseTexture, gl]);

  useEffect(() => () => texture.dispose(), [texture]);

  const { width, height } = useMemo(() => {
    const image = baseTexture.image as { width: number; height: number } | undefined;
    return {
      width: image?.width ?? 256,
      height: image?.height ?? 256,
    };
  }, [baseTexture]);

  useFrame((_, dt) => {
    const dx = getMoveDelta(controls.current, dt);
    if (dx !== 0) {
      moveBy(dx);
    }
  });

  return (
    <mesh position={[x, -1.5, 3]}>
      <planeGeometry args={[width / WORLD_PPU, height / WORLD_PPU]} />
      <meshBasicMaterial map={texture} transparent toneMapped={false} />
    </mesh>
  );
}

export default PlayerSprite;
