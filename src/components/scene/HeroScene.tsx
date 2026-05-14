import { Suspense, useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { Environment, Sparkles } from '@react-three/drei'
import { EffectComposer, Bloom, Vignette } from '@react-three/postprocessing'
import * as THREE from 'three'
import { Pedestal } from './Pedestal'
import { GoldNumerals } from './GoldNumerals'
import { StylizedPhoenix } from './StylizedPhoenix'
import { PhoenixGltf } from './PhoenixGltf'
import { EmberField } from './EmberField'
import { SilhouetteMountains } from './SilhouetteMountains'

/** Default: GLB phoenix (`phoenix_bird.glb`). Set `VITE_USE_PROCEDURAL_PHOENIX=true` for the built‑in mesh. */
const USE_GLTF_PHOENIX = import.meta.env.VITE_USE_PROCEDURAL_PHOENIX !== 'true'

function CameraRig() {
  const { camera, pointer } = useThree()
  const base = useRef(new THREE.Vector3().copy(camera.position))

  useFrame(() => {
    const targetX = base.current.x + pointer.x * 0.55
    const targetY = base.current.y + pointer.y * 0.22
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, targetX, 0.04)
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetY, 0.04)
    camera.lookAt(0, 1.1, 0)
  })

  return null
}

export function HeroScene() {
  const torchPositions = useMemo(
    () => [
      [2.1, 0.35, 1.35],
      [-2.05, 0.35, 1.35],
      [1.55, 0.35, -1.55],
      [-1.5, 0.35, -1.55],
    ] as const,
    [],
  )

  return (
    <>
      <color attach="background" args={['#030204']} />
      <fog attach="fog" args={['#030204', 14, 52]} />

      <CameraRig />

      <ambientLight intensity={0.18} color="#b9a6ff" />
      <hemisphereLight color="#2a1a08" groundColor="#020208" intensity={0.55} />

      <directionalLight
        castShadow
        position={[6, 10, 4]}
        intensity={1.35}
        color="#ffe8c8"
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-far={40}
        shadow-camera-near={1}
        shadow-camera-left={-8}
        shadow-camera-right={8}
        shadow-camera-top={8}
        shadow-camera-bottom={-8}
      />

      <spotLight
        position={[-5, 7, 2]}
        angle={0.45}
        penumbra={0.9}
        intensity={28}
        color="#ff9a4a"
        distance={28}
      >
        <object3D attach="target" position={[0, 1.25, 0]} />
      </spotLight>

      <pointLight position={[0, 3.2, 1.2]} intensity={8} color="#ffd27a" distance={14} />
      <pointLight position={[1.2, 1.5, 2.4]} intensity={4} color="#ff6b2c" distance={12} />

      {torchPositions.map((p, i) => (
        <pointLight key={i} position={p as unknown as THREE.Vector3} intensity={3.2} distance={6} color="#ff5a1f" />
      ))}

      <SilhouetteMountains />
      <EmberField count={420} />

      <group position={[0, -0.02, 0]}>
        <Pedestal />
        <Suspense fallback={null}>
          <GoldNumerals />
        </Suspense>
        <Suspense fallback={null}>
          {USE_GLTF_PHOENIX ? (
            <PhoenixGltf
              url={import.meta.env.VITE_PHOENIX_GLB}
              flyIn={import.meta.env.VITE_PHOENIX_NO_FLY_IN !== 'true'}
            />
          ) : (
            <StylizedPhoenix />
          )}
        </Suspense>
      </group>

      <Sparkles
        count={90}
        scale={[18, 10, 14]}
        position={[0, 4.5, -6]}
        size={3}
        speed={0.35}
        opacity={0.55}
        color="#ffb347"
      />

      <Environment preset="night" environmentIntensity={0.35} />

      <EffectComposer enableNormalPass={false}>
        <Bloom luminanceThreshold={0.42} mipmapBlur intensity={1.25} radius={0.55} />
        <Vignette eskil={false} offset={0.08} darkness={0.85} />
      </EffectComposer>
    </>
  )
}
