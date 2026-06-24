import { ClipboardList, NotebookPen, PawPrint, UserRound } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";

interface Step {
  icon: LucideIcon;
  step: string;
  title: string;
  description: string;
}

const steps: Step[] = [
  {
    icon: UserRound,
    step: "01",
    title: "Veterinário",
    description:
      "O profissional (ou estudante) é o ponto de partida: cadastra e acompanha os próprios pacientes.",
  },
  {
    icon: PawPrint,
    step: "02",
    title: "Paciente",
    description:
      "Cadastre o animal pela raça, a espécie vem junto. Com ou sem tutor, para ONGs e resgates.",
  },
  {
    icon: ClipboardList,
    step: "03",
    title: "Atendimento",
    description:
      "Toda informação clínica nasce de um atendimento: consultas, vacinas, medicações e exames.",
  },
  {
    icon: NotebookPen,
    step: "04",
    title: "SOAP",
    description:
      "Organize o raciocínio em Subjetivo, Objetivo, Avaliação e Plano, em texto livre.",
  },
];

export const HowItWorks = () => (
  <section id="como-funciona" className="mx-auto max-w-6xl px-4 py-24 sm:px-6 sm:py-32">
    <Reveal className="max-w-2xl">
      <Eyebrow>Como funciona</Eyebrow>
      <h2 className="mt-4 text-3xl font-bold tracking-tight text-text-primary sm:text-4xl">
        Do cadastro ao SOAP, em quatro passos
      </h2>
      <p className="mt-4 text-base leading-relaxed text-text-secondary">
        A ficha de um animal é a soma de todos os seus atendimentos. Nada de
        anotação solta: tudo nasce de um atendimento e fica no histórico.
      </p>
    </Reveal>

    <ol className="relative mt-16 grid gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
      <div
        aria-hidden="true"
        className="absolute top-8 hidden border-t-2 border-dashed border-primary-300 lg:left-[12.5%] lg:right-[12.5%] lg:block"
      />
      {steps.map(({ icon: Icon, step, title, description }, i) => (
        <Reveal
          as="li"
          key={step}
          delay={i * 0.08}
          className="relative flex flex-col items-center px-3 text-center"
        >
          <span className="relative z-10 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary-500 shadow-[0_8px_24px_rgba(0,167,111,0.36)] ring-8 ring-background">
            <Icon className="h-7 w-7 text-white" strokeWidth={1.8} aria-hidden="true" />
          </span>
          <span className="mt-4 text-xs font-bold uppercase tracking-wider text-accent-600">
            Etapa {step}
          </span>
          <h3 className="mt-1 text-lg font-bold text-text-primary">{title}</h3>
          <p className="mt-1.5 max-w-xs text-sm leading-relaxed text-text-secondary">
            {description}
          </p>
        </Reveal>
      ))}
    </ol>
  </section>
);
