import SkyGradient from '../background/SkyGradient';
import ParallaxStrips from '../background/ParallaxStrips';
import PlayerSprite from '../player/PlayerSprite';
import ZoneManager from './ZoneManager';

function LayerPlane({
  width,
  height,
  y,
  z,
  color,
}: {
  width: number;
  height: number;
  y: number;
  z: number;
  color: string;
}) {
  return (
    <mesh position={[0, y, z]}>
      <planeGeometry args={[width, height]} />
      <meshBasicMaterial color={color} />
    </mesh>
  );
}

function World() {
  return (
    <group>
      <ZoneManager />
      <SkyGradient />

      <group name="parallax">
        <LayerPlane width={18} height={6} y={3.5} z={-6} color="#1a2233" />
        <LayerPlane width={18} height={5} y={2.8} z={-4} color="#223047" />
        <LayerPlane width={18} height={4} y={2.1} z={-2} color="#2a3c5e" />
        <ParallaxStrips />
      </group>

      <LayerPlane width={20} height={3} y={-2.8} z={1} color="#2f3a2a" />

      <group name="props" position={[0, -1.4, 2]}>
        <LayerPlane width={1} height={1.6} y={0} z={0} color="#5b6b3a" />
        <LayerPlane width={1.2} height={1.2} y={-0.1} z={0.1} color="#4a5a33" />
        <LayerPlane width={0.6} height={0.6} y={-0.4} z={0.2} color="#6b5338" />
      </group>

      <PlayerSprite />
    </group>
  );
}

export default World;
