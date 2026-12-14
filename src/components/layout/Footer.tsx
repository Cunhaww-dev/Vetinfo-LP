import Image from 'next/image';

interface FooterLink {
  href: string;
  label: string;
}

const links: FooterLink[] = [
  { href: '#tour', label: 'O sistema' },
  { href: '#como-funciona', label: 'Como funciona' },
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
            src="/logo.png"
            alt="Vetinfo"
            width={100}
            height={100}
            className="h-9 w-auto"
          />
          <span className="text-lg font-extrabold tracking-tight text-text-primary">
            Vetinfo
          </span>
        </div>
        <p className="mt-3 text-sm leading-relaxed text-text-secondary">
          Prontuário digital veterinário individual, com registro rápido de
          atendimentos e histórico clínico organizado por paciente.
        </p>
      </div>

      <nav aria-label="Rodapé" className="flex flex-wrap gap-x-6 gap-y-3">
        {links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="text-sm font-medium text-text-secondary transition-colors hover:text-primary-600"
          >
            {link.label}
          </a>
        ))}
      </nav>
    </div>

    <div className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-5 text-xs text-text-disabled sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <span>
          © {new Date().getFullYear()} Vetinfo. Todos os direitos reservados.
        </span>
        <span>Produto em pré-lançamento, sujeito a evolução.</span>
      </div>
    </div>
  </footer>
);
