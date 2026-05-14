import { useAnimations, useGLTF } from '@react-three/drei'
import { useEffect, useLayoutEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'
import gsap from 'gsap'
import { LOCAL_PHOENIX_PATH } from '../../config/sketchfabModels'

type Props = {
  /** Defaults to `LOCAL_PHOENIX_PATH` (`phoenix_bird.glb`). */
  url?: string
  /**
   * When true: start at left–low corner, arc up, then perch on the numerals.
   * When false: spawn already perched (no path motion).
   */
  flyIn?: boolean
}

const DRACO = import.meta.env.VITE_GLTF_DRACO === 'true'
const MESHOPT = import.meta.env.VITE_GLTF_MESHOPT === 'true'
const CLIP = import.meta.env.VITE_PHOENIX_CLIP?.trim()
const FLY_CLIP = import.meta.env.VITE_PHOENIX_FLY_CLIP?.trim()
const SIT_CLIP = import.meta.env.VITE_PHOENIX_SIT_CLIP?.trim()

/** Pedestal-group space: left / low / toward camera → arc → on top of “15”. */
const START = new THREE.Vector3(-6.85, 0.05, 6.35)
const MID = new THREE.Vector3(-2.35, 4.45, 3.55)
const END = new THREE.Vector3(0, 3.1, 0.18)

const START_TUPLE: [number, number, number] = [START.x, START.y, START.z]
const END_TUPLE: [number, number, number] = [END.x, END.y, END.z]

const START_ROT: [number, number, number] = [0.18, 0.92, -0.1]
const END_ROT: [number, number, number] = [0, 0, 0]

const FLY_DELAY = 0.55
const LEG1 = 2.4
const LEG2 = 2.55

function pickClip(
  names: string[],
  envName: string | undefined,
  patterns: RegExp[],
  fallbackIndex: number,
) {
  if (envName && names.includes(envName)) return envName
  for (const re of patterns) {
    const hit = names.find((n) => re.test(n))
    if (hit) return hit
  }
  return names[fallbackIndex] ?? names[0]
}

export function PhoenixGltf({ url, flyIn = true }: Props) {
  const src = url || LOCAL_PHOENIX_PATH
  const gltf = useGLTF(src, DRACO, MESHOPT)
  const { scene, animations } = gltf

  const flyGroupRef = useRef<THREE.Group>(null)
  const { actions, names, mixer } = useAnimations(animations, scene)

  useLayoutEffect(() => {
    scene.traverse((child) => {
      if (child instanceof THREE.Mesh) {
        child.castShadow = true
        child.receiveShadow = true
        child.frustumCulled = false
      }
      if (child instanceof THREE.SkinnedMesh) {
        child.frustumCulled = false
      }
    })
    scene.updateMatrixWorld(true)
  }, [scene])

  const scale = useMemo(() => {
    const box = new THREE.Box3().setFromObject(scene)
    const size = new THREE.Vector3()
    box.getSize(size)
    const maxDim = Math.max(size.x, size.y, size.z, 1e-6)
    const targetHeight = 2.2
    return targetHeight / maxDim
  }, [scene])

  useEffect(() => {
    if (import.meta.env.DEV) {
      if (names.length) console.debug('[Phoenix GLB] clips:', names.join(', '))
      else console.debug('[Phoenix GLB] no clips — bind pose only')
    }

    if (!names.length) return

    const flyName = pickClip(
      names,
      FLY_CLIP || CLIP,
      [/fly|flap|soar|glide|wing|air|takeoff|flight/i],
      0,
    )
    let sitName = pickClip(
      names,
      SIT_CLIP,
      [/idle|sit|rest|ground|perch|land|pose|stand|static/i],
      Math.min(1, names.length - 1),
    )
    if (sitName === flyName) {
      sitName = names.find((n) => n !== flyName) ?? flyName
    }

    const fly = actions[flyName]
    const sit = sitName !== flyName ? actions[sitName] : undefined

    if (!flyIn) {
      mixer.stopAllAction()
      if (sit) {
        sit.reset().fadeIn(0.35).play()
      } else if (fly) {
        fly.reset().fadeIn(0.35).play()
      }
      return () => {
        sit?.fadeOut(0.2)
        fly?.fadeOut(0.2)
        mixer.stopAllAction()
      }
    }

    sit?.stop()
    fly?.reset().fadeIn(0.28).play()

    const crossAt = (FLY_DELAY + LEG1 + LEG2 * 0.42) * 1000
    const crossId = window.setTimeout(() => {
      if (sit) {
        fly?.fadeOut(0.75)
        sit.reset().fadeIn(0.75).play()
      }
    }, crossAt)

    return () => {
      window.clearTimeout(crossId)
      fly?.fadeOut(0.2)
      sit?.fadeOut(0.2)
      mixer.stopAllAction()
    }
  }, [actions, names, mixer, flyIn])

  useLayoutEffect(() => {
    const g = flyGroupRef.current
    if (!g || !flyIn) return

    g.position.copy(START)
    g.rotation.set(...START_ROT)

    const tl = gsap.timeline({ delay: FLY_DELAY })
    tl.to(g.rotation, {
      x: END_ROT[0],
      y: END_ROT[1],
      z: END_ROT[2],
      duration: LEG1 + LEG2,
      ease: 'power3.out',
    }, 0)
    tl.to(g.position, { x: MID.x, y: MID.y, z: MID.z, duration: LEG1, ease: 'power2.out' }, 0)
    tl.to(g.position, { x: END.x, y: END.y, z: END.z, duration: LEG2, ease: 'power2.inOut' }, LEG1)

    return () => {
      tl.kill()
    }
  }, [flyIn, scale, scene])

  return (
    <group ref={flyGroupRef} position={flyIn ? START_TUPLE : END_TUPLE} rotation={flyIn ? START_ROT : END_ROT}>
      <primitive object={scene} scale={scale} />
    </group>
  )
}
