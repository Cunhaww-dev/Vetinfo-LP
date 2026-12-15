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
  { href: '#planos', label: 'Planos' },
  { href: '#faq', label: 'Dúvidas' },
];

const ctaClass =
  'h-11 items-center justify-center rounded-lg bg-primary-600 px-4 text-sm font-semibold text-white transition-colors hover:bg-primary-700    ';

// Barra fixa e simples: a marca, as seções e um botão. Fundo branco com uma
// linha embaixo, para não brigar com o conteúdo.
export const Header = () => {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <>
    {/* Pula o menu e vai direto ao conteúdo (aparece só com o teclado) */}
    <a
      href="#conteudo"
      className="sr-only z-[60] rounded-md bg-ink px-4 py-3 text-sm font-semibold text-white focus:not-sr-only focus:fixed focus:left-3 focus:top-3"
    >
      Pular para o conteúdo
    </a>
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-surface/95 backdrop-blur">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex h-16 items-center justify-between gap-3">
          <a
            href="#topo"
            className="flex min-h-11 items-center gap-2"
            aria-label="VetInfo, início"
          >
            <Image
              src="/brand/vetinfo-mark.png"
              alt=""
              width={363}
              height={295}
              priority
              className="h-8 w-auto"
            />
            <Image
              src="/brand/vetinfo-wordmark.png"
              alt="VetInfo"
              width={680}
              height={120}
              priority
              className="h-[17px] w-auto"
            />
          </a>

          <nav aria-label="Seções" className="hidden items-center gap-1 md:flex">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="inline-flex min-h-11 items-center rounded-md px-3 text-sm font-medium text-ink-soft transition-colors hover:text-ink"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <a href="#lead-form" className={`hidden md:inline-flex ${ctaClass}`}>
            Entrar na lista de espera
          </a>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={open}
            aria-controls="menu-mobile"
            className="inline-flex h-11 w-11 items-center justify-center rounded-md text-ink transition-colors hover:bg-mint md:hidden"
          >
            {open ? (
              <X className="h-6 w-6" strokeWidth={1.8} aria-hidden="true" />
            ) : (
              <Menu className="h-6 w-6" strokeWidth={1.8} aria-hidden="true" />
            )}
          </button>
        </div>

        <MobileMenu
          open={open}
          links={links}
          ctaClass={ctaClass}
          onClose={close}
        />
      </div>
    </header>
    </>
  );
};
