import { useRef, useMemo, useEffect } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useMobileDetect } from '@/hooks/useMobileDetect'

export default function NeuralNetwork({ mouse }: { mouse: { x: number; y: number } }) {
  const pointsRef = useRef<THREE.Points>(null)
  const linesRef = useRef<THREE.LineSegments>(null)
  const isMobile = useMobileDetect()

  const count = isMobile ? 80 : 200
  const connectionDistance = isMobile ? 2.5 : 2.0
  const maxLines = count * count

  const { positions, velocities } = useMemo(() => {
    const pos = new Float32Array(count * 3)
    const vel = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 10
      pos[i * 3 + 1] = (Math.random() - 0.5) * 8
      pos[i * 3 + 2] = (Math.random() - 0.5) * 6
      vel[i * 3] = (Math.random() - 0.5) * 0.005
      vel[i * 3 + 1] = (Math.random() - 0.5) * 0.005
      vel[i * 3 + 2] = (Math.random() - 0.5) * 0.003
    }
    return { positions: pos, velocities: vel }
  }, [count])

  const linePositions = useMemo(() => new Float32Array(maxLines * 3), [maxLines])
  const lineColors = useMemo(() => new Float32Array(maxLines * 3), [maxLines])

  // Set up geometries imperatively
  useEffect(() => {
    if (pointsRef.current) {
      const geo = pointsRef.current.geometry
      geo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    }
    if (linesRef.current) {
      const geo = linesRef.current.geometry
      geo.setAttribute('position', new THREE.BufferAttribute(linePositions, 3))
      geo.setAttribute('color', new THREE.BufferAttribute(lineColors, 3))
      geo.setDrawRange(0, 0)
    }
  }, [positions, linePositions, lineColors])

  useFrame(() => {
    if (!pointsRef.current || !linesRef.current) return

    const posAttr = pointsRef.current.geometry.getAttribute('position') as THREE.BufferAttribute | null
    if (!posAttr) return
    const posArr = posAttr.array as Float32Array

    // Move nodes + mouse influence
    for (let i = 0; i < count; i++) {
      const ix = i * 3
      const iy = i * 3 + 1
      const iz = i * 3 + 2

      posArr[ix]! += velocities[ix]! + mouse.x * 0.001
      posArr[iy]! += velocities[iy]! + mouse.y * 0.001
      posArr[iz]! += velocities[iz]!

      if (posArr[ix]! > 5 || posArr[ix]! < -5) velocities[ix]! *= -1
      if (posArr[iy]! > 4 || posArr[iy]! < -4) velocities[iy]! *= -1
      if (posArr[iz]! > 3 || posArr[iz]! < -3) velocities[iz]! *= -1
    }

    posAttr.needsUpdate = true

    // Build connections
    let lineIdx = 0
    for (let i = 0; i < count; i++) {
      for (let j = i + 1; j < count; j++) {
        const dx = posArr[i * 3]! - posArr[j * 3]!
        const dy = posArr[i * 3 + 1]! - posArr[j * 3 + 1]!
        const dz = posArr[i * 3 + 2]! - posArr[j * 3 + 2]!
        const dist = Math.sqrt(dx * dx + dy * dy + dz * dz)

        if (dist < connectionDistance) {
          const alpha = 1 - dist / connectionDistance

          linePositions[lineIdx * 3] = posArr[i * 3]!
          linePositions[lineIdx * 3 + 1] = posArr[i * 3 + 1]!
          linePositions[lineIdx * 3 + 2] = posArr[i * 3 + 2]!
          lineIdx++

          linePositions[lineIdx * 3] = posArr[j * 3]!
          linePositions[lineIdx * 3 + 1] = posArr[j * 3 + 1]!
          linePositions[lineIdx * 3 + 2] = posArr[j * 3 + 2]!

          const c = lineIdx - 1
          lineColors[c * 3] = 0.486 * alpha
          lineColors[c * 3 + 1] = 0.227 * alpha
          lineColors[c * 3 + 2] = 0.929 * alpha
          lineColors[(c + 1) * 3] = 0.486 * alpha
          lineColors[(c + 1) * 3 + 1] = 0.227 * alpha
          lineColors[(c + 1) * 3 + 2] = 0.929 * alpha

          lineIdx++
        }
      }
    }

    const lineGeo = linesRef.current.geometry
    lineGeo.setDrawRange(0, lineIdx)
    const linePosAttr = lineGeo.getAttribute('position') as THREE.BufferAttribute | null
    const lineColAttr = lineGeo.getAttribute('color') as THREE.BufferAttribute | null
    if (linePosAttr) linePosAttr.needsUpdate = true
    if (lineColAttr) lineColAttr.needsUpdate = true
  })

  return (
    <group>
      <points ref={pointsRef}>
        <bufferGeometry />
        <pointsMaterial
          size={0.05}
          color="#a78bfa"
          transparent
          opacity={0.8}
          sizeAttenuation
          depthWrite={false}
        />
      </points>

      <lineSegments ref={linesRef}>
        <bufferGeometry />
        <lineBasicMaterial
          vertexColors
          transparent
          opacity={0.4}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </lineSegments>
    </group>
  )
}
