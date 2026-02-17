import { motion } from 'motion/react'
import { useInView } from 'react-intersection-observer'
import type { ReactNode } from 'react'

interface Props {
  id: string
  children: ReactNode
  className?: string
  noDivider?: boolean
}

export default function SectionWrapper({ id, children, className = '', noDivider = false }: Props) {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.05 })

  return (
    <section id={id} ref={ref} className={`relative py-24 md:py-32 px-5 md:px-8 lg:px-16 ${className}`}>
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
        className="mx-auto max-w-6xl"
      >
        {children}
      </motion.div>
      {!noDivider && <div className="section-divider mt-24 md:mt-32" />}
    </section>
  )
}
