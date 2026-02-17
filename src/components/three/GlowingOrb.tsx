import { useRef, useState } from 'react'
import { Float, Html } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

interface Props {
  position: [number, number, number]
  label: string
  color?: string
}

export default function GlowingOrb({ position, label, color = '#7c3aed' }: Props) {
  const meshRef = useRef<THREE.Mesh>(null)
  const [hovered, setHovered] = useState(false)
  const targetVec = new THREE.Vector3()

  useFrame((_, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.5
      const s = hovered ? 1.3 : 1
      targetVec.set(s, s, s)
      meshRef.current.scale.lerp(targetVec, 0.1)
    }
  })

  return (
    <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.5}>
      <mesh
        ref={meshRef}
        position={position}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        <sphereGeometry args={[0.15, 16, 16]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={hovered ? 2 : 0.8}
          transparent
          opacity={0.9}
        />
      </mesh>
      <Html
        position={[position[0], position[1] - 0.3, position[2]]}
        center
        style={{
          color: 'white',
          fontSize: '10px',
          fontFamily: 'system-ui',
          whiteSpace: 'nowrap',
          userSelect: 'none',
          opacity: hovered ? 1 : 0.7,
          transition: 'opacity 0.2s',
        }}
      >
        {label}
      </Html>
    </Float>
  )
}
