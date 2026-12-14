'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Menu, X } from 'lucide-react';
import { MobileMenu } from '@/components/layout/MobileMenu';

interface NavLink {
  href: string;
  label: string;
}

const links: NavLink[] = [
  { href: '#tour', label: 'O sistema' },
  { href: '#para-o-tutor', label: 'Para o tutor' },
  { href: '#para-quem-e', label: 'Para quem é' },
  { href: '#planos', label: 'Planos' },
  { href: '#faq', label: 'Dúvidas' },
];

const ctaClass =
  'h-10 items-center justify-center rounded-full bg-primary-600 px-4 text-sm font-semibold text-white shadow-[0_8px_16px_rgba(0,75,80,0.28)] transition-colors hover:bg-primary-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500/40 focus-visible:ring-offset-2';

export const Header = () => {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4">
      <div className="mx-auto max-w-6xl">
        {/* Barra fixa (pill estável) */}
        <div className="rounded-full border border-border bg-surface/95 shadow-[0_8px_24px_rgba(145,158,171,0.18)] backdrop-blur">
          <div className="flex h-14 items-center justify-between gap-3 px-3 sm:h-16 sm:px-5">
            <a
              href="#topo"
              className="flex items-center gap-2.5"
              aria-label="Vetinfo, início"
            >
              <Image
                src="/logo.png"
                alt="Vetinfo"
                width={100}
                height={100}
                priority
                className="h-9 w-auto"
              />
              <span className="flex flex-col leading-tight">
                <span className="text-lg font-bold pl-2.5 text-text-primary">
                  Vetinfo
                </span>
                <span className="text-[11px] font-medium text-text-secondary">
                  Prontuário Digital
                </span>
              </span>
            </a>

            <nav aria-label="Seções" className="hidden items-center gap-1 md:flex">
              {links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="rounded-md px-3 py-2 text-sm font-medium text-text-secondary transition-colors hover:bg-grey-200 hover:text-text-primary"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <a href="#lead-form" className={`hidden md:inline-flex ${ctaClass}`}>
              Entrar na lista
            </a>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? 'Fechar menu' : 'Abrir menu'}
              aria-expanded={open}
              aria-controls="menu-mobile"
              className="inline-flex h-10 w-10 items-center justify-center rounded-md text-text-primary transition-colors hover:bg-grey-200 md:hidden"
            >
              {open ? (
                <X className="h-6 w-6" strokeWidth={1.8} aria-hidden="true" />
              ) : (
                <Menu className="h-6 w-6" strokeWidth={1.8} aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Submenu mobile (extensão que desce do header) */}
        <MobileMenu open={open} links={links} ctaClass={ctaClass} onClose={close} />
      </div>
    </header>
  );
};
