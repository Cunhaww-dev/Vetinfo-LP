'use client';

import type { MouseEvent } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

interface NavLink {
  href: string;
  label: string;
}

interface MobileMenuProps {
  open: boolean;
  links: NavLink[];
  ctaClass: string;
  onClose: () => void;
}

// Submenu exclusivo de mobile: desce logo abaixo da barra do header.
export const MobileMenu = ({ open, links, ctaClass, onClose }: MobileMenuProps) => {
  const reduce = useReducedMotion();

  // Trata o toque explicitamente: fecha o menu e faz o scroll manual até a
  // seção. Se o alvo não existir, deixa a âncora nativa agir.
  const handleNavigate =
    (href: string) => (event: MouseEvent<HTMLAnchorElement>) => {
      const target = document.querySelector<HTMLElement>(href);
      if (!target) return;

      event.preventDefault();
      window.history.replaceState(null, '', href);
      onClose();

      // Fechar o menu dispara a animação de colapso do framer-motion, que
      // cancela qualquer scroll suave concorrente (confirmado no Chromium e no
      // iOS Safari). Por isso esperamos a animação terminar antes de rolar.
      // A duração casa com a do MobileMenu (0.26s) + folga. Usa o offset da
      // altura real do header fixo para não esconder a seção atrás da barra.
      const scrollToTarget = () => {
        const header = document.querySelector('header');
        const offset = header ? header.getBoundingClientRect().height : 0;
        const top =
          target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: reduce ? 'auto' : 'smooth' });
      };

      if (reduce) scrollToTarget();
      else window.setTimeout(scrollToTarget, 300);
    };

  return (
    <AnimatePresence initial={false}>
      {open && (
        <motion.div
          id="menu-mobile"
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: reduce ? 0 : 0.26, ease: [0.22, 1, 0.36, 1] }}
          className="overflow-hidden md:hidden"
        >
          <nav
            aria-label="Menu"
            className="flex flex-col gap-1 border-t border-line px-1 pb-4 pt-2"
          >
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleNavigate(link.href)}
                className="rounded-lg px-3 py-3 text-base font-medium text-ink transition-colors hover:bg-mint"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#lead-form"
              onClick={handleNavigate('#lead-form')}
              className={`mt-1 flex w-full ${ctaClass}`}
            >
              Entrar na lista
            </a>
          </nav>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
