import { useMemo, useRef } from 'react'
import * as THREE from 'three'
import { useFrame } from '@react-three/fiber'

type Props = { count?: number }

export function EmberField({ count = 400 }: Props) {
  const points = useRef<THREE.Points>(null)

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      const ix = i * 3
      arr[ix] = (Math.random() - 0.5) * 26
      arr[ix + 1] = Math.random() * 9 + 0.5
      arr[ix + 2] = -4 - Math.random() * 16
    }
    return arr
  }, [count])

  const velocities = useMemo(() => {
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      const ix = i * 3
      arr[ix] = (Math.random() - 0.5) * 0.008
      arr[ix + 1] = 0.01 + Math.random() * 0.02
      arr[ix + 2] = (Math.random() - 0.5) * 0.006
    }
    return arr
  }, [count])

  useFrame(() => {
    if (!points.current) return
    const pos = points.current.geometry.attributes.position.array as Float32Array
    const vel = velocities
    for (let i = 0; i < count; i++) {
      const ix = i * 3
      pos[ix] += vel[ix]
      pos[ix + 1] += vel[ix + 1]
      pos[ix + 2] += vel[ix + 2]
      if (pos[ix + 1] > 12) pos[ix + 1] = 0.2
      if (pos[ix] > 14 || pos[ix] < -14) vel[ix] *= -1
      if (pos[ix + 2] > 2 || pos[ix + 2] < -22) vel[ix + 2] *= -1
    }
    points.current.geometry.attributes.position.needsUpdate = true
  })

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.045}
        color="#ff9a4a"
        transparent
        opacity={0.75}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        sizeAttenuation
      />
    </points>
  )
}
