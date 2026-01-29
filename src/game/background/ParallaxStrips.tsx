import { useEffect, useMemo } from 'react';
import * as THREE from 'three';
import { useTexture } from '@react-three/drei';
import { useThree } from '@react-three/fiber';
import { WORLD_PPU } from '../GameCanvas';
import testImageUrl from '../../assets/test.png';

function ParallaxStrips() {
  const baseTexture = useTexture(testImageUrl);
  const gl = useThree((state) => state.gl);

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
      width: image?.width ?? 512,
      height: image?.height ?? 256,
    };
  }, [baseTexture]);

  return (
    <mesh position={[0, 1, 0]}>
      <planeGeometry args={[width / WORLD_PPU, height / WORLD_PPU]} />
      <meshBasicMaterial map={texture} transparent toneMapped={false} />
    </mesh>
  );
}

export default ParallaxStrips;
