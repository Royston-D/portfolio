import { motion } from 'motion/react'
import SectionWrapper from '@/components/layout/SectionWrapper'
import { resume } from '@/data/resume'
import { fadeInUp, staggerContainer } from '@/utils/animations'

export default function ExperienceSection() {
  return (
    <SectionWrapper id="experience">
      <motion.div
        variants={fadeInUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <span className="text-sm font-medium text-violet-light/70 tracking-widest uppercase mb-3 block">
          My Journey
        </span>
        <h2 className="text-3xl md:text-5xl font-bold text-text-primary">
          Experience
        </h2>
      </motion.div>

      <div className="relative max-w-4xl mx-auto">
        {/* Timeline line */}
        <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px timeline-line md:-translate-x-px" />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="space-y-8 md:space-y-12"
        >
          {resume.experience.map((exp, i) => {
            const isLeft = i % 2 === 0
            return (
              <motion.div
                key={exp.period}
                variants={fadeInUp}
                className={`relative flex items-start gap-6 md:gap-0 ${
                  isLeft ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                {/* Timeline node */}
                <div className="absolute left-6 md:left-1/2 w-3 h-3 -translate-x-1.5 mt-8 z-10">
                  <div className="w-3 h-3 rounded-full bg-violet border-2 border-cosmic-dark" />
                  <div className="w-3 h-3 rounded-full bg-violet/40 absolute inset-0 animate-ping" />
                </div>

                {/* Card */}
                <div className={`ml-14 md:ml-0 md:w-[calc(50%-2.5rem)] ${isLeft ? 'md:pr-0' : 'md:pl-0'}`}>
                  <div className="gradient-border">
                    <div className="relative z-10 rounded-[inherit] bg-cosmic-surface p-6 md:p-7">
                      {/* Period badge */}
                      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet/10 border border-violet/15 mb-4">
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#a78bfa" strokeWidth="2" strokeLinecap="round">
                          <circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" />
                        </svg>
                        <span className="text-xs text-violet-light font-medium">{exp.period}</span>
                      </div>

                      <h3 className="text-xl font-semibold text-text-primary mb-1">{exp.title}</h3>
                      <div className="flex items-center gap-2 mb-4">
                        <span className="text-violet-light font-medium text-sm">{exp.company}</span>
                        <span className="text-text-muted text-xs">&middot; {exp.location}</span>
                      </div>

                      <ul className="space-y-3">
                        {exp.highlights.map((h, idx) => (
                          <li key={idx} className="flex gap-3 text-sm text-text-secondary leading-relaxed">
                            <span className="w-1.5 h-1.5 rounded-full bg-violet/60 mt-2 shrink-0" />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Spacer for alternation */}
                <div className="hidden md:block md:w-[calc(50%-2.5rem)]" />
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </SectionWrapper>
  )
}
