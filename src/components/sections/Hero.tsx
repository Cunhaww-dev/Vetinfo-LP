import { PatientRecord } from '@/components/sections/PatientRecord';

// Topo da página: a frase do produto à esquerda e, à direita, a ficha de um
// paciente montando linha por linha. É o único movimento automático da página.
export const Hero = () => (
  <section id="topo" className="bg-surface pt-16">
    <div className="mx-auto grid max-w-6xl items-center gap-14 px-4 pb-20 pt-14 sm:px-6 sm:pt-20 lg:grid-cols-[1.1fr_1fr] lg:gap-16 lg:pb-28">
      <div>
        <p className="text-sm font-semibold text-primary-600">
          Em testes finais. Entre na lista de espera
        </p>
        <h1 className="mt-5 text-[2.5rem] font-black leading-[1.03] tracking-[-0.035em] text-ink sm:text-[3.4rem] xl:text-[3.75rem]">
          O prontuário feito para o veterinário, não para a clínica.
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-soft">
          Registre o atendimento em SOAP, acompanhe as vacinas e os remédios de
          cada paciente, e deixe o tutor mostrar o histórico do pet a outro
          veterinário que use o VetInfo.
        </p>

        <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center">
          <a
            href="#lead-form"
            className="inline-flex h-12 items-center justify-center rounded-lg bg-primary-600 px-6 text-[15px] font-semibold text-white transition-colors hover:bg-primary-700 "
          >
            Entrar na lista de espera
          </a>
          <a
            href="#tour"
            className="inline-flex h-12 items-center justify-center rounded-lg px-2 text-[15px] font-semibold text-ink underline decoration-primary-500 decoration-2 underline-offset-[6px] transition-colors hover:text-primary-700"
          >
            Ver as telas do sistema
          </a>
        </div>

        <p className="mt-8 text-sm text-ink-soft">
          Grátis para o tutor. O veterinário começa sem pagar.
        </p>
      </div>

      <PatientRecord />
    </div>
  </section>
);
