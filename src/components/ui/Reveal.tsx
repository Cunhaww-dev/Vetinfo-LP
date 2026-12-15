'use client'

import type { ReactNode } from 'react'
import { motion, useReducedMotion } from 'framer-motion'

type RevealTag = 'div' | 'li' | 'article' | 'p'

interface RevealProps {
  children: ReactNode
  className?: string
  delay?: number
  as?: RevealTag
}

// Sobe e aparece quando entra na tela, uma vez só. Respeita quem pediu menos
// movimento no sistema. Para uma lista, passe delay = índice * 0.07.
export const Reveal = ({
  children,
  className,
  delay = 0,
  as = 'div',
}: RevealProps) => {
  const reduce = useReducedMotion()
  const Motion = motion[as] as typeof motion.div

  return (
    <Motion
      className={className}
      initial={reduce ? false : { opacity: 0, y: 18 }}
      whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-8% 0px' }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1], delay }}
    >
      {children}
    </Motion>
  )
}
