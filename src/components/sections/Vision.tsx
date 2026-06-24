import Image from "next/image";
import { ArrowRight, Eye, HeartHandshake, ShieldCheck } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { PawPattern } from "@/components/ui/PawPattern";
import { Reveal } from "@/components/ui/Reveal";
import { WaveDivider } from "@/components/ui/WaveDivider";

interface TrustPoint {
  icon: LucideIcon;
  title: string;
  description: string;
}

const trust: TrustPoint[] = [
  {
    icon: ShieldCheck,
    title: "Ambiente individual",
    description: "Cada profissional tem seu espaço, com pacientes e registros isolados.",
  },
  {
    icon: Eye,
    title: "Somente leitura",
    description: "Códigos com expiração, limite de acessos e revogação a qualquer momento.",
  },
  {
    icon: HeartHandshake,
    title: "Consentimento do tutor",
    description: "Para estudo de casos, o tutor autoriza por termo, com rastreabilidade.",
  },
];

export const Vision = () => (
  <section className="relative overflow-hidden bg-gradient-to-br from-primary-600 to-primary-800">
    <PawPattern
      id="vision-paws"
      className="pointer-events-none absolute inset-0 h-full w-full text-white/[0.06]"
    />

    <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-24 sm:px-6 sm:py-32 lg:grid-cols-[1.4fr_1fr]">
      <Reveal>
        <p className="flex items-center gap-2.5 text-sm font-bold uppercase tracking-wider text-accent-400">
          <span aria-hidden="true" className="h-2 w-2 rounded-full bg-accent-400" />
          Nossa visão
        </p>
        <h2 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl">
          Uma ponte segura entre veterinário, tutor e estudante
        </h2>
        <p className="mt-4 max-w-xl text-base leading-relaxed text-white/90">
          Mais do que registrar atendimentos, o Vetinfo conecta quem cuida do
          animal: o profissional mantém o histórico completo, o tutor acompanha o
          tratamento e o estudante aprende com casos reais, sempre com o controle
          dos dados nas mãos do veterinário.
        </p>

        <ul className="mt-9 grid gap-5 sm:grid-cols-3">
          {trust.map(({ icon: Icon, title, description }) => (
            <li key={title}>
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 ring-1 ring-white/20">
                <Icon className="h-5 w-5 text-accent-400" strokeWidth={1.8} aria-hidden="true" />
              </span>
              <h3 className="mt-3 text-sm font-bold text-white">{title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-white/75">{description}</p>
            </li>
          ))}
        </ul>

        <a
          href="#lead-form"
          className="mt-9 inline-flex items-center gap-2 text-sm font-semibold text-white transition-colors hover:text-accent-400"
        >
          Entrar na lista de espera
          <ArrowRight className="h-4 w-4" strokeWidth={2.2} aria-hidden="true" />
        </a>
      </Reveal>

      <Reveal delay={0.1} className="relative hidden justify-center lg:flex">
        <div
          aria-hidden="true"
          className="absolute h-72 w-72 rounded-full bg-white/10 blur-3xl"
        />
        <Image
          src="/passarinho.png"
          alt="Mascote passarinho do Vetinfo"
          width={1024}
          height={1536}
          className="relative w-[300px] max-w-full drop-shadow-2xl"
        />
      </Reveal>
    </div>

    <WaveDivider className="absolute inset-x-0 bottom-0 text-surface" />
  </section>
);
