import { Stars } from '@react-three/drei'
import { useMobileDetect } from '@/hooks/useMobileDetect'

export default function CosmicStars() {
  const isMobile = useMobileDetect()

  return (
    <Stars
      radius={100}
      depth={50}
      count={isMobile ? 1000 : 3000}
      factor={4}
      saturation={0}
      fade
      speed={1}
    />
  )
}
