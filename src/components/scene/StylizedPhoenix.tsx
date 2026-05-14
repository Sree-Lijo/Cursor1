import { useLayoutEffect, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import gsap from 'gsap'

export function StylizedPhoenix() {
  const root = useRef<THREE.Group>(null)
  const leftWing = useRef<THREE.Mesh>(null)
  const rightWing = useRef<THREE.Mesh>(null)
  const tail = useRef<THREE.Group>(null)

  useLayoutEffect(() => {
    if (!leftWing.current || !rightWing.current) return
    const tl = gsap.timeline({ repeat: -1, yoyo: true })
    tl.to(
      leftWing.current.rotation,
      { z: 0.42, duration: 2.4, ease: 'sine.inOut' },
      0,
    )
    tl.to(
      rightWing.current.rotation,
      { z: -0.42, duration: 2.4, ease: 'sine.inOut' },
      0,
    )
    if (tail.current) {
      tl.to(tail.current.rotation, { x: 0.12, duration: 2.4, ease: 'sine.inOut' }, 0)
    }
    return () => {
      tl.kill()
    }
  }, [])

  useFrame((state) => {
    if (!root.current) return
    const t = state.clock.elapsedTime
    root.current.position.y = 2.95 + Math.sin(t * 0.9) * 0.04
  })

  return (
    <group ref={root} position={[0, 2.95, 0]}>
      <mesh castShadow position={[0, 0.05, 0]}>
        <sphereGeometry args={[0.28, 32, 32]} />
        <meshPhysicalMaterial
          color="#d9a74a"
          metalness={1}
          roughness={0.25}
          emissive="#ff6a1a"
          emissiveIntensity={0.35}
          clearcoat={1}
        />
      </mesh>

      <mesh castShadow position={[0.12, 0.18, -0.05]} rotation={[0.2, -0.2, -0.15]}>
        <coneGeometry args={[0.08, 0.35, 10]} />
        <meshPhysicalMaterial
          color="#ffb347"
          metalness={0.6}
          roughness={0.35}
          emissive="#ff3c00"
          emissiveIntensity={0.8}
        />
      </mesh>

      <mesh ref={leftWing} castShadow position={[0.32, 0.08, 0]} rotation={[0, 0, 0.85]}>
        <boxGeometry args={[0.85, 0.06, 0.42]} />
        <meshPhysicalMaterial
          color="#c9923a"
          metalness={1}
          roughness={0.22}
          emissive="#ff5a14"
          emissiveIntensity={0.55}
        />
      </mesh>

      <mesh ref={rightWing} castShadow position={[-0.32, 0.08, 0]} rotation={[0, 0, -0.85]}>
        <boxGeometry args={[0.85, 0.06, 0.42]} />
        <meshPhysicalMaterial
          color="#c9923a"
          metalness={1}
          roughness={0.22}
          emissive="#ff5a14"
          emissiveIntensity={0.55}
        />
      </mesh>

      <group ref={tail} position={[0, -0.05, -0.28]}>
        {[0, 0.08, -0.08].map((off, i) => (
          <mesh key={i} castShadow position={[off * 0.5, -0.15 - i * 0.08, -0.12 - i * 0.05]} rotation={[0.85, 0, off]}>
            <coneGeometry args={[0.06, 0.45 + i * 0.05, 8]} />
            <meshStandardMaterial
              color="#2a1208"
              emissive="#ff4500"
              emissiveIntensity={1.2 - i * 0.25}
              metalness={0.4}
              roughness={0.4}
            />
          </mesh>
        ))}
      </group>
    </group>
  )
}
