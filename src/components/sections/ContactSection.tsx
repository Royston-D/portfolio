import { motion } from 'motion/react'
import SectionWrapper from '@/components/layout/SectionWrapper'
import SocialIcon from '@/components/ui/SocialIcon'
import { resume } from '@/data/resume'
import { fadeInUp, staggerContainer } from '@/utils/animations'

const contactInfo = [
  {
    label: 'Email',
    value: resume.email,
    href: `mailto:${resume.email}`,
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#a78bfa" strokeWidth="1.5" strokeLinecap="round">
        <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    label: 'Phone',
    value: resume.phone,
    href: `tel:${resume.phone}`,
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#a78bfa" strokeWidth="1.5" strokeLinecap="round">
        <path d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
      </svg>
    ),
  },
  {
    label: 'Location',
    value: resume.location,
    href: null,
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#a78bfa" strokeWidth="1.5" strokeLinecap="round">
        <path d="M17.657 16.657L13.414 20.9a2 2 0 01-2.828 0l-4.243-4.243a8 8 0 1111.314 0z" />
        <circle cx="12" cy="11" r="3" />
      </svg>
    ),
  },
]

export default function ContactSection() {
  return (
    <SectionWrapper id="contact" noDivider>
      {/* Ambient glow behind section */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="ambient-orb w-[400px] h-[400px] bg-violet top-[20%] left-[10%]" style={{ opacity: 0.08 }} />
        <div className="ambient-orb w-[300px] h-[300px] bg-cyan bottom-[10%] right-[10%]" style={{ opacity: 0.06, animationDelay: '-3s' }} />
      </div>

      <motion.div
        variants={fadeInUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <span className="text-sm font-medium text-violet-light/70 tracking-widest uppercase mb-3 block">
          Let's connect
        </span>
        <h2 className="text-3xl md:text-5xl font-bold text-text-primary mb-4">
          Get in Touch
        </h2>
        <p className="text-text-muted max-w-md mx-auto">
          Have a project in mind or want to collaborate? I'd love to hear from you.
        </p>
      </motion.div>

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="max-w-2xl mx-auto"
      >
        {/* Contact info cards */}
        <motion.div variants={fadeInUp} className="grid sm:grid-cols-3 gap-4 mb-10">
          {contactInfo.map((item) => {
            const Wrapper = item.href ? 'a' : 'div'
            const linkProps = item.href ? { href: item.href } : {}
            return (
              <Wrapper
                key={item.label}
                {...linkProps}
                className="glass glass-hover rounded-xl p-6 text-center group cursor-pointer"
              >
                <div className="w-12 h-12 rounded-xl bg-violet/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-violet/20 transition-colors">
                  {item.icon}
                </div>
                <p className="text-xs text-text-muted mb-1 uppercase tracking-wider">{item.label}</p>
                <p className="text-sm text-text-secondary group-hover:text-violet-light transition-colors break-all">
                  {item.value}
                </p>
              </Wrapper>
            )
          })}
        </motion.div>

        {/* Social links */}
        <motion.div variants={fadeInUp} className="flex justify-center gap-3 mb-12">
          {resume.socialLinks.map((link) => (
            <SocialIcon key={link.label} link={link} />
          ))}
        </motion.div>

        {/* Big CTA */}
        <motion.div variants={fadeInUp} className="text-center">
          <a
            href={`mailto:${resume.email}`}
            className="group relative inline-flex items-center gap-3 px-10 py-4 rounded-full bg-gradient-to-r from-violet to-violet-dim text-white font-semibold text-lg overflow-hidden transition-all duration-300 hover:shadow-2xl hover:shadow-violet/20 hover:-translate-y-1"
          >
            <span className="relative z-10">Let's Work Together</span>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="relative z-10 group-hover:translate-x-1 transition-transform">
              <path d="M5 12h14m-7-7l7 7-7 7" />
            </svg>
            <div className="absolute inset-0 bg-gradient-to-r from-violet-dim to-cyan opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </a>
        </motion.div>
      </motion.div>

      {/* Footer */}
      <div className="mt-24 pt-8 border-t border-white/5 text-center">
        <p className="text-sm text-text-muted">
          &copy; {new Date().getFullYear()} {resume.name}. Built with React & Three.js
        </p>
      </div>
    </SectionWrapper>
  )
}
