import Image from 'next/image';

interface FooterLink {
  href: string;
  label: string;
}

const links: FooterLink[] = [
  { href: '#tour', label: 'O sistema' },
  { href: '#recursos', label: 'Recursos' },
  { href: '#para-o-tutor', label: 'Para o tutor' },
  { href: '#planos', label: 'Planos' },
  { href: '#faq', label: 'Dúvidas' },
  { href: '#lead-form', label: 'Entrar na lista' },
];

export const Footer = () => (
  <footer className="bg-surface">
    <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-12 sm:px-6 md:flex-row md:items-center md:justify-between">
      <div className="max-w-sm">
        <div className="flex items-center gap-2.5">
          <Image
            src="/brand/vetinfo-mark.png"
            alt=""
            width={363}
            height={295}
            className="h-8 w-auto"
          />
          <Image
            src="/brand/vetinfo-wordmark.png"
            alt="VetInfo"
            width={680}
            height={120}
            className="h-[17px] w-auto"
          />
        </div>
        <p className="mt-3 text-sm leading-relaxed text-ink-soft">
          Prontuário digital veterinário individual, com registro rápido de
          atendimentos e histórico clínico organizado por paciente.
        </p>
        <p className="mt-3 text-sm text-ink-soft">
          Fale com a gente:{' '}
          <a
            href="mailto:contato@vetinfo.com.br"
            className="inline-flex min-h-11 items-center font-semibold text-primary-700 underline decoration-primary-500/40 underline-offset-4 transition-colors hover:text-primary-600 hover:decoration-primary-600"
          >
            contato@vetinfo.com.br
          </a>
        </p>
      </div>

      <nav aria-label="Rodapé" className="flex flex-wrap gap-x-6">
        {links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="inline-flex min-h-11 items-center text-sm font-medium text-ink-soft transition-colors hover:text-ink"
          >
            {link.label}
          </a>
        ))}
      </nav>
    </div>

    <div className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-5 text-xs text-ink-soft sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <span>
          © {new Date().getFullYear()} VetInfo. Todos os direitos reservados.
        </span>
        <span>Produto em pré-lançamento, sujeito a evolução.</span>
      </div>
    </div>
  </footer>
);
