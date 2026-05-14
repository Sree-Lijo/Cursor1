import { useMemo } from 'react'
import * as THREE from 'three'

export function Pedestal() {
  const stone = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: '#0c0b10',
        metalness: 0.35,
        roughness: 0.55,
        clearcoat: 0.4,
        clearcoatRoughness: 0.35,
        emissive: '#1a1208',
        emissiveIntensity: 0.25,
      }),
    [],
  )

  const rim = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#1f1812',
        metalness: 0.85,
        roughness: 0.28,
        emissive: '#5c3d12',
        emissiveIntensity: 0.35,
      }),
    [],
  )

  return (
    <group>
      <mesh receiveShadow castShadow position={[0, 0.28, 0]} material={stone}>
        <cylinderGeometry args={[2.35, 2.55, 0.45, 64]} />
      </mesh>
      <mesh receiveShadow castShadow position={[0, 0.62, 0]} material={stone}>
        <cylinderGeometry args={[1.85, 2.05, 0.55, 64]} />
      </mesh>
      <mesh receiveShadow castShadow position={[0, 1.02, 0]} material={stone}>
        <cylinderGeometry args={[1.45, 1.75, 0.65, 64]} />
      </mesh>
      <mesh receiveShadow position={[0, 1.345, 0]} rotation={[-Math.PI / 2, 0, 0]} material={rim}>
        <torusGeometry args={[1.52, 0.04, 12, 80]} />
      </mesh>

      {[
        [2.1, 0.35, 1.35],
        [-2.05, 0.35, 1.35],
        [1.55, 0.35, -1.55],
        [-1.5, 0.35, -1.55],
      ].map((pos, i) => (
        <group key={i} position={pos as unknown as THREE.Vector3}>
          <mesh castShadow rotation={[0, 0, Math.PI]}>
            <coneGeometry args={[0.12, 0.42, 12]} />
            <meshStandardMaterial
              color="#2a1810"
              emissive="#ff4a12"
              emissiveIntensity={1.8}
              metalness={0.2}
              roughness={0.45}
            />
          </mesh>
        </group>
      ))}
    </group>
  )
}
