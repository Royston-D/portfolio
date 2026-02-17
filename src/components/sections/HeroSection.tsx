import { lazy, Suspense } from 'react'
import { motion } from 'motion/react'
import TypewriterText from '@/components/ui/TypewriterText'
import ScrollIndicator from '@/components/layout/ScrollIndicator'
import { resume } from '@/data/resume'
import { useMousePosition } from '@/hooks/useMousePosition'
import { useMobileDetect } from '@/hooks/useMobileDetect'

const CanvasWrapper = lazy(() => import('@/components/three/CanvasWrapper'))
const NeuralNetwork = lazy(() => import('@/components/three/NeuralNetwork'))
const CosmicStars = lazy(() => import('@/components/three/CosmicStars'))
const FloatingGeometry = lazy(() => import('@/components/three/FloatingGeometry'))

export default function HeroSection() {
  const mouse = useMousePosition()
  const isMobile = useMobileDetect()

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* 3D Background */}
      {!isMobile && (
        <Suspense fallback={null}>
          <CanvasWrapper withPostProcessing>
            <ambientLight intensity={0.2} />
            <pointLight position={[10, 10, 10]} intensity={0.4} color="#7c3aed" />
            <pointLight position={[-10, -5, 5]} intensity={0.2} color="#06b6d4" />
            <NeuralNetwork mouse={{ x: mouse.normalizedX, y: mouse.normalizedY }} />
            <CosmicStars />
            <FloatingGeometry />
          </CanvasWrapper>
        </Suspense>
      )}

      {/* CSS ambient orbs (visible on all devices) */}
      <div className="ambient-orb w-[500px] h-[500px] bg-violet top-[-10%] left-[-10%]" style={{ animationDelay: '0s' }} />
      <div className="ambient-orb w-[400px] h-[400px] bg-cyan bottom-[-5%] right-[-5%]" style={{ animationDelay: '-3s' }} />
      <div className="ambient-orb w-[300px] h-[300px] bg-pink top-[40%] right-[10%]" style={{ animationDelay: '-5s', opacity: 0.08 }} />

      {/* Gradient overlays for depth */}
      <div className="absolute inset-0 bg-gradient-to-b from-cosmic-dark via-transparent to-cosmic-dark pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_20%,var(--color-cosmic-dark)_80%)] pointer-events-none" />

      {/* Content */}
      <div className="relative z-10 text-center px-5 max-w-5xl">
        {/* Greeting badge */}
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ delay: 0.1, duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-violet/20 bg-violet/5 mb-8"
        >
          <span className="w-2 h-2 rounded-full bg-emerald-400 pulse-dot" />
          <span className="text-sm text-text-secondary">Available for opportunities</span>
        </motion.div>

        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold mb-6 leading-[1.05]"
        >
          <span className="text-text-primary">Hi, I'm </span>
          <span className="bg-gradient-to-r from-violet-light via-violet to-cyan bg-clip-text text-transparent glow-text">
            {resume.name}
          </span>
        </motion.h1>

        {/* Typewriter subtitle */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="text-lg sm:text-xl md:text-2xl text-text-secondary mb-10 h-10"
        >
          <TypewriterText texts={resume.subtitles} />
        </motion.div>

        {/* CTA buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.6 }}
          className="flex flex-wrap gap-4 justify-center"
        >
          <a
            href="#contact"
            className="group relative px-8 py-3.5 rounded-full bg-gradient-to-r from-violet to-violet-dim text-white font-medium overflow-hidden transition-all duration-300 hover:shadow-xl hover:shadow-violet/25 hover:-translate-y-0.5"
          >
            <span className="relative z-10">Get in Touch</span>
            <div className="absolute inset-0 bg-gradient-to-r from-violet-dim to-cyan opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </a>
          <a
            href="#projects"
            className="px-8 py-3.5 rounded-full border border-white/10 text-text-secondary font-medium hover:border-violet/30 hover:text-text-primary hover:bg-white/5 transition-all duration-300 hover:-translate-y-0.5"
          >
            View My Work
          </a>
        </motion.div>

        {/* Quick stats row */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="mt-16 flex items-center justify-center gap-8 md:gap-12"
        >
          {[
            { value: '2+', label: 'Years Exp.' },
            { value: 'AI/ML', label: 'Specialist' },
            { value: 'Team', label: 'Lead' },
          ].map((stat, i) => (
            <div key={stat.label} className="text-center">
              <div className="text-lg md:text-xl font-bold text-text-primary">{stat.value}</div>
              <div className="text-xs text-text-muted mt-0.5">{stat.label}</div>
              {i < 2 && (
                <div className="absolute right-0 top-1/2 -translate-y-1/2 w-px h-6 bg-white/10 hidden md:block" />
              )}
            </div>
          ))}
        </motion.div>
      </div>

      <ScrollIndicator />
    </section>
  )
}
