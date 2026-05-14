import { Center, Text3D } from '@react-three/drei'

export function GoldNumerals() {
  return (
    <group position={[0, 1.85, 0]}>
      <Center top>
        <Text3D
          font="/fonts/helvetiker_bold.typeface.json"
          size={1.05}
          height={0.38}
          curveSegments={12}
          bevelEnabled
          bevelThickness={0.06}
          bevelSize={0.035}
          bevelOffset={0}
          bevelSegments={4}
          letterSpacing={-0.06}
        >
          15
          <meshPhysicalMaterial
            color="#e6c56c"
            metalness={1}
            roughness={0.28}
            clearcoat={1}
            clearcoatRoughness={0.2}
            emissive="#6b3a08"
            emissiveIntensity={0.22}
          />
        </Text3D>
      </Center>
    </group>
  )
}
