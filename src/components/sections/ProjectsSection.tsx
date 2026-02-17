import { useRef, type MouseEvent } from 'react'
import { motion } from 'motion/react'
import SectionWrapper from '@/components/layout/SectionWrapper'
import { resume } from '@/data/resume'
import { fadeInUp } from '@/utils/animations'

export default function ProjectsSection() {
  const cardRef = useRef<HTMLDivElement>(null)

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    const x = e.clientX - rect.left - rect.width / 2
    const y = e.clientY - rect.top - rect.height / 2
    const rotateX = (y / rect.height) * -5
    const rotateY = (x / rect.width) * 5
    cardRef.current.style.transform = `perspective(1200px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`
  }

  const handleMouseLeave = () => {
    if (cardRef.current) {
      cardRef.current.style.transform = 'perspective(1200px) rotateX(0deg) rotateY(0deg)'
      cardRef.current.style.transition = 'transform 0.5s ease-out'
      setTimeout(() => {
        if (cardRef.current) cardRef.current.style.transition = 'transform 0.1s ease-out'
      }, 500)
    }
  }

  const project = resume.projects[0]!

  return (
    <SectionWrapper id="projects">
      <motion.div
        variants={fadeInUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <span className="text-sm font-medium text-violet-light/70 tracking-widest uppercase mb-3 block">
          What I've built
        </span>
        <h2 className="text-3xl md:text-5xl font-bold text-text-primary">
          Featured Project
        </h2>
      </motion.div>

      <motion.div
        variants={fadeInUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="max-w-4xl mx-auto"
      >
        <div
          ref={cardRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          className="gradient-border transition-transform duration-100 ease-out"
          style={{ transformStyle: 'preserve-3d' }}
        >
          <div className="relative z-10 rounded-[inherit] bg-cosmic-surface p-8 md:p-12">
            <div style={{ transform: 'translateZ(20px)' }}>
              {/* Featured badge */}
              <div className="flex items-center gap-3 mb-8">
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 pulse-dot" />
                  <span className="text-xs uppercase tracking-widest text-emerald-400 font-medium">
                    Featured
                  </span>
                </div>
              </div>

              {/* Project title & role */}
              <h3 className="text-3xl md:text-4xl font-bold text-text-primary mb-2">{project.name}</h3>
              <p className="text-violet-light font-medium mb-6">{project.role}</p>

              {/* Description */}
              <p className="text-text-secondary leading-relaxed mb-8 text-lg max-w-2xl">{project.description}</p>

              {/* Tech stack */}
              <div>
                <p className="text-xs text-text-muted uppercase tracking-widest mb-3 font-medium">Tech Stack</p>
                <div className="flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="skill-pill px-4 py-2 text-sm rounded-lg border border-violet/20 text-violet-light bg-violet/8 hover:bg-violet/15 hover:border-violet/35 transition-all"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </SectionWrapper>
  )
}
