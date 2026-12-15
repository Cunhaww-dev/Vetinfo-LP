'use client'

import Image from 'next/image'
import { motion, useReducedMotion } from 'framer-motion'

const pets = {
  cachorro: { src: '/pets/cachorro.webp', width: 400, height: 545 },
  gato: { src: '/pets/gato.webp', width: 400, height: 496 },
  passarinho: { src: '/pets/passarinho.webp', width: 400, height: 474 },
} as const

interface PetProps {
  kind: keyof typeof pets
  className?: string
  delay?: number
  // Lado para onde o pet inclina quando o mouse passa por cima
  tilt?: 'left' | 'right'
}

// Mascote 3D do VetInfo. Pula para dentro da tela quando aparece e balança
// a cabeça quando o mouse passa por cima. É decoração: o leitor de tela pula.
export const Pet = ({ kind, className = '', delay = 0, tilt = 'right' }: PetProps) => {
  const reduce = useReducedMotion()
  const { src, width, height } = pets[kind]
  const angle = tilt === 'right' ? 6 : -6

  return (
    <motion.div
      aria-hidden="true"
      className={`pointer-events-auto select-none ${className}`}
      style={{ transformOrigin: '50% 100%' }}
      initial={reduce ? false : { opacity: 0, y: 28, scale: 0.85 }}
      whileInView={reduce ? undefined : { opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: '-5% 0px' }}
      whileHover={
        reduce
          ? undefined
          : {
              rotate: [0, angle, -angle / 2, 0],
              transition: { duration: 0.6, ease: 'easeInOut' },
            }
      }
      transition={{ type: 'spring', stiffness: 260, damping: 17, delay }}
    >
      <Image
        src={src}
        alt=""
        width={width}
        height={height}
        draggable={false}
        className="h-auto w-full drop-shadow-[0_14px_14px_rgba(15,46,43,0.22)]"
      />
    </motion.div>
  )
}
