import { Suspense, lazy, type ReactNode } from 'react'
import { Canvas } from '@react-three/fiber'
import { Preload } from '@react-three/drei'

const PostProcessing = lazy(() => import('./PostProcessing'))

interface Props {
  children: ReactNode
  className?: string
  withPostProcessing?: boolean
}

export default function CanvasWrapper({ children, className = '', withPostProcessing = false }: Props) {
  return (
    <Canvas
      className={className}
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: true }}
      camera={{ position: [0, 0, 5], fov: 75 }}
      performance={{ min: 0.5 }}
      style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none' }}
    >
      <Suspense fallback={null}>
        {children}
        {withPostProcessing && <PostProcessing />}
        <Preload all />
      </Suspense>
    </Canvas>
  )
}
