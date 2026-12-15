import { Reveal } from '@/components/ui/Reveal';
import {
  FileText,
  NotebookPen,
  Paperclip,
  Pill,
  ShieldCheck,
  Syringe,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

interface Feature {
  icon: LucideIcon;
  title: string;
  description: string;
}

const features: Feature[] = [
  {
    icon: NotebookPen,
    title: 'SOAP em todo atendimento',
    description:
      'Subjetivo, Objetivo, Avaliação e Plano em texto livre, com peso, temperatura e escore corporal.',
  },
  {
    icon: Pill,
    title: 'Medicações',
    description:
      'Dose, via e período. O uso contínuo aparece no resumo do paciente até você encerrar.',
  },
  {
    icon: Syringe,
    title: 'Carteira de vacinas',
    description:
      'Próxima dose, fabricante e lote. Dá para registrar as vacinas antigas também.',
  },
  {
    icon: Paperclip,
    title: 'Anexos',
    description:
      'Exames, laudos, raio-X e fotos de lesões, guardados dentro do atendimento.',
  },
  {
    icon: FileText,
    title: 'Espécies e raças padronizadas',
    description:
      'Escolha a raça e a espécie vem junto. Do cão ao jabuti, sem nome escrito de três jeitos.',
  },
  {
    icon: ShieldCheck,
    title: 'Compartilhamento com consentimento',
    description:
      'Códigos só de leitura, com validade e limite de acessos. O tutor decide quem vê.',
  },
];

// O que o sistema guarda. Lista simples, sem cartões: o ícone pequeno ao lado
// do título e uma linha em cima de cada item.
export const Features = () => (
  <section id="recursos" className="bg-surface">
    <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
      <Reveal className="grid gap-6 lg:grid-cols-[1fr_1.2fr] lg:items-end lg:gap-16">
        <h2 className="text-3xl font-extrabold tracking-tight text-ink sm:text-[2.6rem] sm:leading-[1.1]">
          Tudo nasce de um atendimento
        </h2>
        <p className="text-lg leading-relaxed text-ink-soft">
          Você cadastra o paciente pela raça e registra cada consulta. A ficha
          é a soma desses atendimentos: nada de anotação solta em caderno ou
          no WhatsApp.
        </p>
      </Reveal>

      <ul className="mt-14 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {features.map(({ icon: Icon, title, description }, i) => (
          <Reveal
            as="li"
            key={title}
            delay={(i % 3) * 0.08}
            className="border-t-2 border-ink pt-5"
          >
            <h3 className="flex items-center gap-2.5 text-base font-bold text-ink">
              <Icon
                className="h-5 w-5 shrink-0 text-primary-600"
                strokeWidth={2}
                aria-hidden="true"
              />
              {title}
            </h3>
            <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">
              {description}
            </p>
          </Reveal>
        ))}
      </ul>
    </div>
  </section>
);
