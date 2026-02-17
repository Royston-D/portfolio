import { motion } from 'motion/react'
import SectionWrapper from '@/components/layout/SectionWrapper'
import { resume } from '@/data/resume'
import { fadeInUp, staggerContainer } from '@/utils/animations'

export default function EducationSection() {
  return (
    <SectionWrapper id="education">
      <motion.div
        variants={fadeInUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <span className="text-sm font-medium text-violet-light/70 tracking-widest uppercase mb-3 block">
          Academic Background
        </span>
        <h2 className="text-3xl md:text-5xl font-bold text-text-primary">
          Education
        </h2>
      </motion.div>

      {/* Education cards - flip on hover */}
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto mb-16"
      >
        {resume.education.map((edu) => (
          <motion.div key={edu.degree} variants={fadeInUp} className="flip-card h-72">
            <div className="flip-card-inner relative w-full h-full">
              {/* Front */}
              <div className="flip-card-front absolute inset-0 glass rounded-2xl p-8 flex flex-col items-center justify-center text-center border border-violet/15 hover:border-violet/25 transition-colors">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-violet to-cyan flex items-center justify-center mb-5 rotate-3">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="round">
                    <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                    <path d="M6 12v5c0 1.657 2.686 3 6 3s6-1.343 6-3v-5" />
                  </svg>
                </div>
                <h3 className="text-lg font-semibold text-text-primary mb-2 leading-tight">{edu.degree}</h3>
                <p className="text-violet-light text-sm mb-3">{edu.institution}</p>
                <p className="text-xs text-text-muted">{edu.period}</p>
                <p className="text-xs text-text-muted mt-4 opacity-50">Hover to see details</p>
              </div>

              {/* Back */}
              <div className="flip-card-back absolute inset-0 glass rounded-2xl p-8 flex flex-col items-center justify-center text-center border border-cyan/20">
                <h4 className="text-sm font-semibold text-text-primary mb-2 uppercase tracking-wider">Focus Area</h4>
                <p className="text-violet-light text-sm mb-5 leading-relaxed">{edu.focus}</p>
                {edu.coursework && (
                  <>
                    <h4 className="text-xs text-text-muted uppercase tracking-wider mb-3">Key Coursework</h4>
                    <div className="flex flex-wrap gap-1.5 justify-center">
                      {edu.coursework.slice(0, 6).map((course) => (
                        <span
                          key={course}
                          className="px-2.5 py-1 text-xs rounded-lg border border-cyan/20 text-cyan bg-cyan/5"
                        >
                          {course}
                        </span>
                      ))}
                    </div>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Certifications */}
      <motion.div
        variants={fadeInUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <div className="text-center mb-8">
          <h3 className="text-xl font-semibold text-text-primary">
            Certifications & Training
          </h3>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-4xl mx-auto">
          {resume.certifications.map((cert) => (
            <div
              key={cert.name}
              className="glass glass-hover rounded-xl p-5 border border-white/5"
            >
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-violet/10 flex items-center justify-center shrink-0 mt-0.5">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#a78bfa" strokeWidth="2" strokeLinecap="round">
                    <path d="M12 15l-3 3 1-4-3-3h4L12 7l1 4h4l-3 3 1 4z" />
                  </svg>
                </div>
                <div>
                  <p className="text-xs text-violet-light font-medium mb-0.5">{cert.provider}</p>
                  <p className="text-sm text-text-secondary leading-snug">{cert.name}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </SectionWrapper>
  )
}
