"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";

type RevealTag =
  | "div"
  | "li"
  | "ul"
  | "ol"
  | "article"
  | "section"
  | "span"
  | "details";

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: RevealTag;
}

// Fade-up sutil ao entrar na viewport (uma vez). Só opacity/transform (leve, GPU)
// e respeita prefers-reduced-motion. Para "stagger", passe delay = índice * passo.
export const Reveal = ({ children, className, delay = 0, as = "div" }: RevealProps) => {
  const reduce = useReducedMotion();
  const Motion = motion[as] as typeof motion.div;

  return (
    <Motion
      className={className}
      initial={reduce ? false : { opacity: 0, y: 16 }}
      whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1], delay }}
    >
      {children}
    </Motion>
  );
};
