import { useRef, type MouseEvent } from 'react'
import { motion } from 'motion/react'
import SectionWrapper from '@/components/layout/SectionWrapper'
import { resume } from '@/data/resume'
import { fadeInUp, staggerContainer } from '@/utils/animations'

const stats = [
  { value: '2+', label: 'Years Experience', icon: '&#9889;' },
  { value: '10+', label: 'AI/ML Features', icon: '&#129504;' },
  { value: '40%', label: 'Perf. Improvement', icon: '&#128640;' },
]

export default function AboutSection() {
  const cardRef = useRef<HTMLDivElement>(null)

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    const x = e.clientX - rect.left - rect.width / 2
    const y = e.clientY - rect.top - rect.height / 2
    const rotateX = (y / rect.height) * -8
    const rotateY = (x / rect.width) * 8
    cardRef.current.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`
  }

  const handleMouseLeave = () => {
    if (cardRef.current) {
      cardRef.current.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg)'
      cardRef.current.style.transition = 'transform 0.5s ease-out'
      setTimeout(() => {
        if (cardRef.current) cardRef.current.style.transition = 'transform 0.1s ease-out'
      }, 500)
    }
  }

  return (
    <SectionWrapper id="about">
      {/* Section heading */}
      <motion.div
        variants={fadeInUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <span className="text-sm font-medium text-violet-light/70 tracking-widest uppercase mb-3 block">
          Get to know me
        </span>
        <h2 className="text-3xl md:text-5xl font-bold text-text-primary">
          About Me
        </h2>
      </motion.div>

      <div className="grid lg:grid-cols-5 gap-12 lg:gap-16 items-start">
        {/* Summary text - takes 3 cols */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="lg:col-span-3 order-2 lg:order-1"
        >
          <motion.p variants={fadeInUp} className="text-text-secondary leading-relaxed text-lg mb-8">
            {resume.summary}
          </motion.p>

          {/* Stats */}
          <motion.div variants={fadeInUp} className="grid grid-cols-3 gap-4">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="glass glass-hover rounded-xl p-5 text-center"
              >
                <div
                  className="text-2xl md:text-3xl font-bold bg-gradient-to-br from-violet-light to-cyan bg-clip-text text-transparent"
                >
                  {stat.value}
                </div>
                <div className="text-xs text-text-muted mt-2 leading-tight">{stat.label}</div>
              </div>
            ))}
          </motion.div>

          {/* Core competencies */}
          <motion.div variants={fadeInUp} className="mt-8 flex flex-wrap gap-2">
            {['AI/ML Engineering', 'LLM Integration', 'Full-Stack Development', 'Team Leadership', 'Microservices', 'NLP Systems'].map(tag => (
              <span key={tag} className="px-3 py-1.5 text-xs rounded-full border border-violet/15 text-text-secondary bg-violet/5">
                {tag}
              </span>
            ))}
          </motion.div>
        </motion.div>

        {/* 3D Tilt Profile Card - takes 2 cols */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="lg:col-span-2 flex justify-center order-1 lg:order-2"
        >
          <div
            ref={cardRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className="glass rounded-2xl p-8 w-full max-w-xs transition-transform duration-100 ease-out border border-violet/15 hover:border-violet/30"
            style={{ transformStyle: 'preserve-3d' }}
          >
            <div style={{ transform: 'translateZ(30px)' }}>
              {/* Avatar */}
              <div className="relative w-24 h-24 mx-auto mb-6">
                <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-violet via-violet-dim to-cyan flex items-center justify-center text-4xl font-bold text-white rotate-3">
                  R
                </div>
                <div className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-emerald-400 border-2 border-cosmic-dark pulse-dot" />
              </div>

              <h3 className="text-xl font-semibold text-center text-text-primary mb-1">{resume.name}</h3>
              <p className="text-sm text-violet-light text-center mb-5">{resume.title}</p>

              {/* Divider */}
              <div className="w-12 h-px bg-gradient-to-r from-transparent via-violet/40 to-transparent mx-auto mb-5" />

              <div className="space-y-3 text-sm">
                <div className="flex items-center gap-3 text-text-secondary">
                  <div className="w-8 h-8 rounded-lg bg-violet/10 flex items-center justify-center shrink-0">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#a78bfa" strokeWidth="2" strokeLinecap="round">
                      <path d="M17.657 16.657L13.414 20.9a2 2 0 01-2.828 0l-4.243-4.243a8 8 0 1111.314 0z" />
                      <circle cx="12" cy="11" r="3" />
                    </svg>
                  </div>
                  <span>{resume.location}</span>
                </div>
                <div className="flex items-center gap-3 text-text-secondary">
                  <div className="w-8 h-8 rounded-lg bg-violet/10 flex items-center justify-center shrink-0">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#a78bfa" strokeWidth="2" strokeLinecap="round">
                      <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <span className="truncate">{resume.email}</span>
                </div>
                <div className="flex items-center gap-3 text-text-secondary">
                  <div className="w-8 h-8 rounded-lg bg-violet/10 flex items-center justify-center shrink-0">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#a78bfa" strokeWidth="2" strokeLinecap="round">
                      <path d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <span>{resume.phone}</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </SectionWrapper>
  )
}
