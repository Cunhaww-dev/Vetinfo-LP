import { ArrowRight, FileText, NotebookPen, Paperclip, Pill, ShieldCheck, Syringe } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { PawPattern } from "@/components/ui/PawPattern";
import { Reveal } from "@/components/ui/Reveal";

interface Feature {
  icon: LucideIcon;
  title: string;
  description: string;
}

const features: Feature[] = [
  { icon: NotebookPen, title: "SOAP em todo atendimento", description: "Subjetivo, Objetivo, Avaliação e Plano em texto livre, no ritmo da rotina clínica." },
  { icon: Pill, title: "Medicações prescritas", description: "Dosagem, via, datas e uso contínuo, consolidados no histórico do paciente." },
  { icon: Syringe, title: "Carteira de vacinas", description: "Próxima dose, fabricante e lote, com espaço para importar aplicações antigas." },
  { icon: Paperclip, title: "Anexos por tipo", description: "Exames, laudos, raio-x e fotos de lesões organizados dentro de cada atendimento." },
  { icon: FileText, title: "Espécies e raças padronizadas", description: "Escolha a raça e a espécie vem junto. Dados limpos e sempre filtráveis." },
  { icon: ShieldCheck, title: "Compartilhamento consentido", description: "Links somente leitura, com expiração e limite de acessos, sempre com consentimento." },
];

export const Features = () => (
  <section id="recursos" className="mx-auto max-w-6xl px-4 py-24 sm:px-6 sm:py-32">
    <div className="relative overflow-hidden rounded-[28px] bg-surface p-7 shadow-[0_0_2px_rgba(145,158,171,0.08),0_12px_24px_-4px_rgba(145,158,171,0.12)] sm:p-10 lg:p-14">
      <PawPattern
        id="features-paws"
        className="pointer-events-none absolute -right-8 -top-8 h-72 w-72 text-primary-500/[0.06]"
      />

      <div className="relative grid gap-y-10 lg:grid-cols-5 lg:gap-x-14">
        <Reveal className="lg:col-span-2">
          <Eyebrow>Recursos</Eyebrow>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-text-primary sm:text-4xl">
            Tudo o que o atendimento precisa, sem o que ele não precisa
          </h2>
          <p className="mt-4 text-base leading-relaxed text-text-secondary">
            Foco estreito de propósito: cada recurso existe para dar clareza de
            domínio e velocidade ao registro clínico do dia a dia.
          </p>
          <a
            href="#lead-form"
            className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary-700 transition-colors hover:text-primary-600"
          >
            Quero conhecer o Vetinfo
            <ArrowRight className="h-4 w-4" strokeWidth={2.2} aria-hidden="true" />
          </a>
        </Reveal>

        <div className="grid gap-x-8 gap-y-9 sm:grid-cols-2 lg:col-span-3">
          {features.map(({ icon: Icon, title, description }, i) => (
            <Reveal as="article" key={title} delay={i * 0.06}>
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-100">
                <Icon className="h-6 w-6 text-primary-600" strokeWidth={1.8} aria-hidden="true" />
              </span>
              <h3 className="mt-4 text-base font-bold text-text-primary">{title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-text-secondary">
                {description}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  </section>
);
