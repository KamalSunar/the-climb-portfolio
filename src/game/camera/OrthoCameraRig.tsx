import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { OrthographicCamera } from '@react-three/drei';
import { useFrame, useThree } from '@react-three/fiber';
import { usePlayerStore } from '../player/controls';

const CAMERA_Z = 10;
const CAMERA_Y = 0;
const CAMERA_ZOOM = 100;
const FOLLOW_SMOOTHING = 6;

function OrthoCameraRig() {
  const cameraRef = useRef<THREE.OrthographicCamera | null>(null);
  const set = useThree((state) => state.set);
  const playerX = usePlayerStore((state) => state.x);

  useEffect(() => {
    if (cameraRef.current) {
      set({ camera: cameraRef.current });
    }
  }, [set]);

  useFrame((_, dt) => {
    if (!cameraRef.current) return;
    const camera = cameraRef.current;
    const targetX = playerX;
    camera.position.x += (targetX - camera.position.x) * (1 - Math.exp(-FOLLOW_SMOOTHING * dt));
    camera.position.y = CAMERA_Y;
    camera.position.z = CAMERA_Z;
    camera.updateProjectionMatrix();
  });

  return (
    <OrthographicCamera
      ref={cameraRef}
      makeDefault
      position={[0, CAMERA_Y, CAMERA_Z]}
      zoom={CAMERA_ZOOM}
    />
  );
}

export default OrthoCameraRig;
