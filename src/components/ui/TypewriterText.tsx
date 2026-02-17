import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'motion/react'

interface Props {
  texts: string[]
  className?: string
}

export default function TypewriterText({ texts, className = '' }: Props) {
  const [index, setIndex] = useState(0)
  const [displayed, setDisplayed] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const current = texts[index % texts.length]!
    const speed = isDeleting ? 30 : 80

    if (!isDeleting && displayed === current) {
      const timeout = setTimeout(() => setIsDeleting(true), 2000)
      return () => clearTimeout(timeout)
    }

    if (isDeleting && displayed === '') {
      setIsDeleting(false)
      setIndex((prev) => (prev + 1) % texts.length)
      return
    }

    const timeout = setTimeout(() => {
      setDisplayed(
        isDeleting ? current.slice(0, displayed.length - 1) : current.slice(0, displayed.length + 1),
      )
    }, speed)

    return () => clearTimeout(timeout)
  }, [displayed, isDeleting, index, texts])

  return (
    <span className={className}>
      <AnimatePresence mode="wait">
        <motion.span key={displayed} className="inline-block">
          {displayed}
        </motion.span>
      </AnimatePresence>
      <motion.span
        animate={{ opacity: [1, 0] }}
        transition={{ duration: 0.5, repeat: Infinity, repeatType: 'reverse' }}
        className="inline-block ml-0.5 w-0.5 h-[1em] bg-violet-light align-middle"
      />
    </span>
  )
}
