const dark = '#05060a'
const ridge = '#0a0d14'

export function SilhouetteMountains() {
  return (
    <group position={[0, 0.4, -10]}>
      <mesh position={[-6, 1.2, -2]} rotation={[0, 0.25, 0]}>
        <boxGeometry args={[14, 3.5, 2]} />
        <meshStandardMaterial color={dark} metalness={0.1} roughness={1} />
      </mesh>
      <mesh position={[2, 0.9, -3]} rotation={[0, -0.15, 0]}>
        <boxGeometry args={[18, 2.8, 2.2]} />
        <meshStandardMaterial color={ridge} metalness={0.15} roughness={1} />
      </mesh>
      <mesh position={[8, 1.4, -1]} rotation={[0, -0.35, 0]}>
        <boxGeometry args={[12, 4.2, 1.8]} />
        <meshStandardMaterial color={dark} metalness={0.1} roughness={1} />
      </mesh>
      <mesh position={[0, 0.35, 1]} rotation={[-Math.PI / 2.2, 0, 0]}>
        <planeGeometry args={[48, 18]} />
        <meshStandardMaterial color="#020306" metalness={0.05} roughness={1} />
      </mesh>
    </group>
  )
}
