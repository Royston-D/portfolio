import { motion, AnimatePresence } from 'motion/react'
import { navItems } from '@/data/resume'

interface Props {
  isOpen: boolean
  onClose: () => void
  activeSection: string
}

export default function MobileMenu({ isOpen, onClose, activeSection }: Props) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 md:hidden"
        >
          {/* Backdrop */}
          <div className="absolute inset-0 bg-cosmic-dark/90 backdrop-blur-2xl" onClick={onClose} />

          {/* Menu panel */}
          <motion.nav
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 250 }}
            className="absolute right-0 top-0 h-full w-72 bg-cosmic-surface/95 backdrop-blur-xl border-l border-violet/10 flex flex-col items-center justify-center gap-2 px-8"
          >
            {/* Close button */}
            <button
              onClick={onClose}
              className="absolute top-5 right-5 p-2 rounded-lg text-text-muted hover:text-text-primary hover:bg-white/5 transition-all"
              aria-label="Close menu"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
            </button>

            {/* Nav links */}
            {navItems.map((item, i) => (
              <motion.a
                key={item.href}
                href={`#${item.href}`}
                onClick={onClose}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 + 0.1 }}
                className={`w-full text-center py-3 rounded-xl text-lg font-medium transition-all ${
                  activeSection === item.href
                    ? 'text-violet-light bg-violet/10'
                    : 'text-text-secondary hover:text-text-primary hover:bg-white/5'
                }`}
              >
                {item.label}
              </motion.a>
            ))}
          </motion.nav>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
