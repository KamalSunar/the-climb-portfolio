function SkyGradient() {
  return (
    <mesh position={[0, 3.8, -8]}>
      <planeGeometry args={[20, 10]} />
      <meshBasicMaterial color="#0b1626" />
    </mesh>
  );
}

export default SkyGradient;
