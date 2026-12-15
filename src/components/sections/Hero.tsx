import { PatientRecord } from '@/components/sections/PatientRecord'
import { PawPattern } from '@/components/ui/PawPattern'
import { Pet } from '@/components/ui/Pet'
import { Reveal } from '@/components/ui/Reveal'
import { WaveDivider } from '@/components/ui/WaveDivider'

// Topo da página: fundo verde com patinhas, a frase do produto à esquerda e, à
// direita, a ficha do Thor com o cachorro sentado em cima. A onda no fim tem
// a cor da seção seguinte (Tour, bg-mint).
export const Hero = () => (
  <section
    id="topo"
    className="on-dark relative overflow-hidden bg-gradient-to-br from-primary-600 to-primary-800 pt-16"
  >
    <PawPattern
      id="hero-paws"
      className="pointer-events-none absolute inset-0 h-full w-full text-white/[0.07]"
    />

    <div className="relative mx-auto grid max-w-6xl items-center gap-8 px-4 pb-14 pt-14 sm:px-6 sm:pt-20 lg:grid-cols-[1.1fr_1fr] lg:gap-16 lg:pb-16">
      <div>
        <Reveal as="p" className="text-sm font-semibold text-accent-300">
          Em testes finais. Entre na lista de espera
        </Reveal>
        <Reveal delay={0.07}>
          <h1 className="mt-5 text-[2.5rem] font-black leading-[1.03] tracking-[-0.035em] text-white sm:text-[3.4rem] xl:text-[3.75rem]">
            O prontuário feito para o veterinário, não para a clínica.
          </h1>
        </Reveal>
        <Reveal
          as="p"
          delay={0.14}
          className="mt-6 max-w-xl text-lg leading-relaxed text-white/85"
        >
          Registre o atendimento em SOAP, acompanhe as vacinas e os remédios de
          cada paciente, e deixe o tutor mostrar o histórico do pet a outro
          veterinário que use o VetInfo.
        </Reveal>

        <Reveal
          delay={0.21}
          className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center"
        >
          <a
            href="#lead-form"
            className="inline-flex h-12 items-center justify-center rounded-lg bg-accent-400 px-6 text-[15px] font-bold text-ink shadow-[0_10px_20px_-8px_rgba(207,116,31,0.7)] transition-colors hover:bg-accent-300"
          >
            Entrar na lista de espera
          </a>
          <a
            href="#tour"
            className="inline-flex h-12 items-center justify-center rounded-lg px-2 text-[15px] font-semibold text-white underline decoration-accent-400 decoration-2 underline-offset-[6px] transition-colors hover:text-accent-300"
          >
            Ver as telas do sistema
          </a>
        </Reveal>

        <Reveal as="p" delay={0.28} className="mt-8 text-sm text-white/75">
          Grátis para o tutor. O veterinário começa sem pagar.
        </Reveal>
      </div>

      {/* O espaço do cachorro fica dentro da coluna (pt), para ele nunca
          passar para trás do header fixo quando a ficha sobe. */}
      <div className="relative pt-[5.7rem] sm:pt-[7.1rem]">
        <Pet
          kind="cachorro"
          delay={0.9}
          className="absolute right-5 top-0 z-10 w-24 sm:right-10 sm:w-[7.5rem]"
        />
        <PatientRecord />
      </div>
    </div>

    <WaveDivider className="relative text-mint" />
  </section>
)
