import { Reveal } from '@/components/ui/Reveal';

interface Profile {
  title: string;
  description: string;
}

const profiles: Profile[] = [
  {
    title: 'O veterinário',
    description:
      'Registra a consulta rápido, no meio da rotina: pacientes, tutores, atendimentos, vacinas, remédios e anexos. E vê o histórico que o tutor libera.',
  },
  {
    title: 'O estudante',
    description:
      'Usa as mesmas telas sem CRMV, para estudar casos reais. Os atendimentos ficam marcados como de estudante. Ao receber o CRMV, a mesma conta vira profissional.',
  },
  {
    title: 'O tutor',
    description:
      'Acompanha atendimentos, remédios e vacinas do pet, sem pagar nada. Libera o acesso com um QR code e tira quando quiser.',
  },
];

// Três parágrafos curtos, um por pessoa. Sem lista de checks: os planos logo
// abaixo já têm a lista do que cada um recebe.
export const Audience = () => (
  <section id="para-quem-e" className="bg-mint">
    <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
      <Reveal>
        <h2 className="max-w-2xl text-3xl font-extrabold tracking-tight text-ink sm:text-[2.6rem] sm:leading-[1.1]">
          Um histórico, três pessoas cuidando
        </h2>
      </Reveal>

      <div className="mt-12 grid gap-10 md:grid-cols-3 md:gap-12">
        {profiles.map((p, i) => (
          <Reveal as="article" key={p.title} delay={i * 0.1}>
            <h3 className="text-xl font-extrabold text-ink">{p.title}</h3>
            <p className="mt-3 text-[15px] leading-relaxed text-ink-soft">
              {p.description}
            </p>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);
