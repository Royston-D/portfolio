import type { ReactNode } from 'react'

interface Props {
  children: ReactNode
  className?: string
}

export default function GradientBorder({ children, className = '' }: Props) {
  return (
    <div className={`gradient-border ${className}`}>
      <div className="relative z-10 rounded-[inherit] bg-cosmic-dark/90 p-6">{children}</div>
    </div>
  )
}
