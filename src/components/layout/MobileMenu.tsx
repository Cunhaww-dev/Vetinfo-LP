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

// Submenu exclusivo de mobile: abre como uma extensão do header (um cartão da
// mesma "matéria" que desce abaixo da barra) e some ao fechar, deixando só a pill.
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
      // altura real do header fixo para não esconder a seção atrás da pill.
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
            className="mt-2 flex flex-col gap-1 rounded-3xl border border-border bg-surface/95 p-2 shadow-[0_8px_24px_rgba(145,158,171,0.18)] backdrop-blur"
          >
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleNavigate(link.href)}
                className="rounded-2xl px-4 py-3 text-sm font-medium text-text-secondary transition-colors hover:bg-grey-200 hover:text-text-primary"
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
