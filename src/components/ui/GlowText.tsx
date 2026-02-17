import type { ReactNode } from 'react'

interface Props {
  children: ReactNode
  className?: string
  as?: 'h1' | 'h2' | 'h3' | 'span'
}

export default function GlowText({ children, className = '', as: Tag = 'span' }: Props) {
  return (
    <Tag
      className={`bg-gradient-to-r from-violet-light via-violet to-cyan bg-clip-text text-transparent glow-text ${className}`}
    >
      {children}
    </Tag>
  )
}
