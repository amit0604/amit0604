import { Canvas, useFrame } from '@react-three/fiber'
import { Sparkles } from '@react-three/drei'
import { Suspense, useMemo, useRef } from 'react'
import * as THREE from 'three'
import { useThemeContext } from '../hooks/useThemeContext'
import type { Theme } from '../hooks/theme'

function seeded(seed: number) {
  let s = seed
  return () => {
    s = (s * 16807) % 2147483647
    return (s - 1) / 2147483646
  }
}

function NetworkField({ theme }: { theme: Theme }) {
  const { pointsGeo, linesGeo } = useMemo(() => {
    const rand = seeded(42)
    const count = 70
    const positions = new Float32Array(count * 3)
    for (let i = 0; i < count; i += 1) {
      positions[i * 3] = (rand() - 0.5) * 7
      positions[i * 3 + 1] = (rand() - 0.5) * 5
      positions[i * 3 + 2] = (rand() - 0.5) * 3
    }

    const segs: number[] = []
    for (let i = 0; i < positions.length; i += 3) {
      for (let j = i + 3; j < positions.length; j += 3) {
        const dx = positions[i] - positions[j]
        const dy = positions[i + 1] - positions[j + 1]
        const dz = positions[i + 2] - positions[j + 2]
        if (Math.hypot(dx, dy, dz) < 1.4) {
          segs.push(
            positions[i],
            positions[i + 1],
            positions[i + 2],
            positions[j],
            positions[j + 1],
            positions[j + 2],
          )
        }
      }
    }

    const pointsGeo = new THREE.BufferGeometry()
    pointsGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    const linesGeo = new THREE.BufferGeometry()
    linesGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(segs), 3))
    return { pointsGeo, linesGeo }
  }, [])

  const group = useRef<THREE.Group>(null)

  useFrame((state) => {
    if (!group.current) return
    const t = state.clock.elapsedTime
    group.current.rotation.y = t * 0.04
    group.current.position.x = state.pointer.x * 0.15
    group.current.position.y = state.pointer.y * 0.1
  })

  const nodeColor = theme === 'dark' ? '#cbb9a0' : '#8f8270'
  const lineColor = theme === 'dark' ? '#f7f4ee' : '#121212'

  return (
    <group ref={group}>
      <points geometry={pointsGeo}>
        <pointsMaterial color={nodeColor} size={0.04} sizeAttenuation depthWrite={false} />
      </points>
      <lineSegments geometry={linesGeo}>
        <lineBasicMaterial color={lineColor} transparent opacity={theme === 'dark' ? 0.16 : 0.14} />
      </lineSegments>
    </group>
  )
}

function SceneContent({ theme }: { theme: Theme }) {
  return (
    <>
      <ambientLight intensity={0.7} />
      <NetworkField theme={theme} />
      <Sparkles
        count={28}
        scale={[5.5, 4, 2.5]}
        size={1.8}
        speed={0.25}
        color={theme === 'dark' ? '#cbb9a0' : '#8f8270'}
        opacity={0.45}
      />
    </>
  )
}

export function HeroScene() {
  const { theme } = useThemeContext()
  const reduce =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches

  if (reduce) return null

  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 4.4], fov: 42 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
    >
      <Suspense fallback={null}>
        <SceneContent theme={theme} />
      </Suspense>
    </Canvas>
  )
}
