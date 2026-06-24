import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { PawPattern } from '@/components/ui/PawPattern';
import { Reveal } from '@/components/ui/Reveal';
import { WaveDivider } from '@/components/ui/WaveDivider';

const highlights: string[] = [
  'Atendimentos com SOAP',
  'Histórico por paciente',
  'Preenchimento rápido',
];

export const Hero = () => (
  <section
    id="topo"
    className="relative flex min-h-dvh items-center overflow-hidden bg-gradient-to-br from-primary-600 to-primary-800"
  >
    <PawPattern
      id="hero-paws"
      className="pointer-events-none absolute inset-0 h-full w-full text-white/[0.06]"
    />
    <div
      aria-hidden="true"
      className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-white/[0.06]"
    />

    <div className="mx-auto w-full max-w-6xl px-4 py-28 sm:px-6 sm:py-32">
      <div className="grid items-center gap-10 lg:grid-cols-2">
        <div className="max-w-2xl">
          <Reveal>
            <span className="inline-flex items-center gap-2.5 rounded-full bg-white/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-white ring-1 ring-white/20">
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-accent-400"
              />
              Em breve, entre na lista de espera
            </span>
          </Reveal>

          <Reveal delay={0.08}>
            <h1 className="mt-6 text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl">
              O prontuário digital{' '}
              <span className="text-accent-400">feito para o veterinário</span>,
              não para a clínica.
            </h1>
          </Reveal>

          <Reveal delay={0.16}>
            <p className="mt-6 text-lg leading-relaxed text-white/90">
              Registre atendimentos com rapidez, acompanhe a vida clínica de
              cada paciente e compartilhe com tutores e estudantes de forma
              controlada. Simples, individual e organizado, sem o peso de um
              sistema de gestão.
            </p>
          </Reveal>

          <Reveal delay={0.24} className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a href="#lead-form">
              <Button variant="accent" size="lg" className="w-full sm:w-auto">
                Quero acesso antecipado
                <ArrowRight
                  className="h-4 w-4"
                  strokeWidth={2.2}
                  aria-hidden="true"
                />
              </Button>
            </a>
            <a href="#como-funciona">
              <Button
                variant="ghost"
                size="lg"
                className="w-full border-2 border-white/70 text-white hover:bg-white/15 sm:w-auto"
              >
                Ver como funciona
              </Button>
            </a>
          </Reveal>

          <Reveal as="ul" delay={0.32} className="mt-10 flex flex-wrap gap-x-6 gap-y-2">
            {highlights.map((item) => (
              <li
                key={item}
                className="flex items-center gap-2 text-sm font-medium text-white/90"
              >
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full bg-accent-400"
                />
                {item}
              </li>
            ))}
          </Reveal>
        </div>

        <Reveal
          delay={0.2}
          className="relative hidden justify-center lg:flex lg:w-full lg:max-w-none"
        >
          <div
            aria-hidden="true"
            className="absolute h-128 w-lg rounded-full bg-accent-500/25 blur-3xl"
          />
          <Image
            src="/heroimage.png"
            alt="Mascote do Vetinfo"
            width={1024}
            height={1024}
            priority
            className="relative w-full max-w-lg xl:max-w-xl drop-shadow-2xl object-contain"
          />
        </Reveal>
      </div>
    </div>

    <WaveDivider className="absolute inset-x-0 bottom-0 text-background" />
  </section>
);
