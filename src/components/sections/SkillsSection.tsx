import React from 'react'
import { motion } from 'motion/react'
import SectionWrapper from '@/components/layout/SectionWrapper'
import { resume } from '@/data/resume'
import { fadeInUp, staggerContainer } from '@/utils/animations'

const categoryColors: Record<string, { border: string; text: string; bg: string; glow: string }> = {
  'AI/ML & Data Science': { border: 'rgba(236,72,153,0.25)', text: '#f472b6', bg: 'rgba(236,72,153,0.08)', glow: 'rgba(236,72,153,0.4)' },
  Frontend: { border: 'rgba(6,182,212,0.25)', text: '#22d3ee', bg: 'rgba(6,182,212,0.08)', glow: 'rgba(6,182,212,0.4)' },
  Backend: { border: 'rgba(59,130,246,0.25)', text: '#60a5fa', bg: 'rgba(59,130,246,0.08)', glow: 'rgba(59,130,246,0.4)' },
  'Database & Cloud': { border: 'rgba(124,58,237,0.25)', text: '#a78bfa', bg: 'rgba(124,58,237,0.08)', glow: 'rgba(124,58,237,0.4)' },
}

const categoryIcons: Record<string, React.ReactNode> = {
  'AI/ML & Data Science': (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
      <circle cx="12" cy="12" r="3" /><path d="M12 2v4m0 12v4m10-10h-4M6 12H2m15.07-7.07l-2.83 2.83M9.76 14.24l-2.83 2.83m11.14 0l-2.83-2.83M9.76 9.76L6.93 6.93" />
    </svg>
  ),
  Frontend: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
      <rect x="2" y="3" width="20" height="14" rx="2" /><path d="M8 21h8m-4-4v4" />
    </svg>
  ),
  Backend: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
      <rect x="2" y="2" width="20" height="8" rx="2" /><rect x="2" y="14" width="20" height="8" rx="2" /><circle cx="6" cy="6" r="1" fill="currentColor" /><circle cx="6" cy="18" r="1" fill="currentColor" />
    </svg>
  ),
  'Database & Cloud': (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
      <ellipse cx="12" cy="5" rx="9" ry="3" /><path d="M21 12c0 1.66-4.03 3-9 3s-9-1.34-9-3" /><path d="M3 5v14c0 1.66 4.03 3 9 3s9-1.34 9-3V5" />
    </svg>
  ),
}

export default function SkillsSection() {
  return (
    <SectionWrapper id="skills">
      <motion.div
        variants={fadeInUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <span className="text-sm font-medium text-violet-light/70 tracking-widest uppercase mb-3 block">
          What I work with
        </span>
        <h2 className="text-3xl md:text-5xl font-bold text-text-primary">
          Technical Skills
        </h2>
      </motion.div>

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="grid md:grid-cols-2 gap-6"
      >
        {resume.skills.map((cat) => {
          const colors = categoryColors[cat.category] ?? categoryColors['Database & Cloud']!
          return (
            <motion.div
              key={cat.category}
              variants={fadeInUp}
              className="glass glass-hover rounded-2xl p-6 md:p-8"
            >
              {/* Category header */}
              <div className="flex items-center gap-3 mb-6">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center"
                  style={{ backgroundColor: colors.bg, color: colors.text }}
                >
                  {categoryIcons[cat.category]}
                </div>
                <h3 className="text-lg font-semibold text-text-primary">{cat.category}</h3>
              </div>

              {/* Skills grid */}
              <div className="flex flex-wrap gap-2">
                {cat.skills.map((skill) => (
                  <span
                    key={skill}
                    className="skill-pill px-3 py-1.5 text-sm rounded-lg border cursor-default"
                    style={{
                      borderColor: colors.border,
                      color: colors.text,
                      backgroundColor: colors.bg,
                      '--pill-color': colors.glow,
                    } as React.CSSProperties}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          )
        })}
      </motion.div>
    </SectionWrapper>
  )
}
