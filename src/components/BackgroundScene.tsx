import { useEffect, useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import type { Group } from 'three'
import { scrollProgress } from '../scroll.ts'

function Shapes() {
  const group = useRef<Group>(null)

  useFrame(({ clock }) => {
    const mesh = group.current
    if (!mesh) return
    const scroll = scrollProgress.current
    mesh.rotation.y = clock.elapsedTime * 0.1 + scroll * Math.PI
    mesh.rotation.x = 0.18 + scroll * 0.7
    mesh.position.y = 0.25 - scroll * 2.5
  })

  return (
    <group ref={group} position={[1.85, 0.15, 0]}>
      <mesh position={[0.15, 0.45, 0]} rotation={[0.5, 0.2, 0.15]}>
        <torusGeometry args={[1.2, 0.34, 24, 72]} />
        <meshStandardMaterial color="#ff4d3a" roughness={0.4} metalness={0.08} />
      </mesh>
      <mesh position={[1.35, -0.85, -0.3]} rotation={[0.2, 0.6, 0.1]}>
        <icosahedronGeometry args={[0.92, 0]} />
        <meshStandardMaterial color="#6a56f2" roughness={0.36} metalness={0.1} />
      </mesh>
      <mesh position={[-0.85, 1.15, -0.8]} rotation={[0.4, 0.3, 0.5]}>
        <octahedronGeometry args={[0.62, 0]} />
        <meshStandardMaterial color="#12a3a3" roughness={0.32} metalness={0.12} />
      </mesh>
      <mesh position={[1.7, 1.25, -1.2]} rotation={[0.3, 0.5, 0.2]}>
        <boxGeometry args={[0.85, 0.85, 0.85]} />
        <meshStandardMaterial color="#ffc83d" roughness={0.48} metalness={0.05} />
      </mesh>
      <mesh position={[-0.2, -1.25, 0.4]} rotation={[0.8, 0.2, 0.4]}>
        <torusGeometry args={[0.48, 0.14, 16, 40]} />
        <meshStandardMaterial color="#ff7a59" roughness={0.34} metalness={0.12} />
      </mesh>
    </group>
  )
}

export default function BackgroundScene() {
  const [running, setRunning] = useState(true)

  useEffect(() => {
    const onVisibility = () => setRunning(!document.hidden)
    document.addEventListener('visibilitychange', onVisibility)
    return () => document.removeEventListener('visibilitychange', onVisibility)
  }, [])

  return (
    <div className="scene" aria-hidden="true">
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0.15, 8.4], fov: 40 }}
        frameloop={running ? 'always' : 'demand'}
        gl={{ alpha: true, antialias: true }}
        onCreated={({ gl }) => {
          gl.setClearColor('#f3efe6', 0)
        }}
      >
        <fog attach="fog" args={['#f3efe6', 7.5, 15]} />
        <ambientLight intensity={1.2} />
        <directionalLight position={[4, 5, 6]} intensity={1.55} />
        <directionalLight position={[-5, -2, -2]} intensity={0.4} color="#ddd6ff" />
        <Shapes />
      </Canvas>
    </div>
  )
}
