import { Reveal } from '@/components/ui/Reveal';
import { Check } from 'lucide-react';
import {
  FREE_LIMITS,
  PRO_PRICE,
  formatBRL,
} from '@/lib/pricing';

interface Plan {
  name: string;
  audience: string;
  price: string;
  period?: string;
  note: string;
  features: string[];
  highlight?: boolean;
}

const plans: Plan[] = [
  {
    name: 'Tutor',
    audience: 'Para quem cuida do pet',
    price: 'Grátis',
    note: 'Sempre grátis, sem cartão.',
    features: [
      'Histórico de atendimentos e vacinas',
      'QR code para dar acesso ao veterinário',
      'Lista de acessos e alterações',
      'Foto e nome do pet do seu jeito',
    ],
  },
  {
    name: 'Inicial',
    audience: 'Para o veterinário e o estudante testarem',
    price: 'Grátis',
    note: 'Para conhecer o sistema com casos reais.',
    features: [
      `Até ${FREE_LIMITS.guardians} tutores`,
      `Até ${FREE_LIMITS.patientsPerGuardian} pacientes por tutor`,
      'Atendimentos em SOAP, vacinas, remédios e anexos',
    ],
  },
  {
    name: 'Pro',
    audience: 'Para o dia a dia do veterinário',
    price: formatBRL(PRO_PRICE),
    period: '/mês',
    note: 'Tudo do VetInfo, sem limite.',
    features: [
      'Tutores e pacientes sem limite',
      'Tudo o que tem no plano Inicial',
    ],
    highlight: true,
  },
];

// Três planos. O Pro tem a borda verde e o botão cheio; os outros, contorno.
export const Pricing = () => (
  <section id="planos" className="bg-surface">
    <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
      <Reveal className="max-w-2xl">
        <h2 className="text-3xl font-extrabold tracking-tight text-ink sm:text-[2.6rem] sm:leading-[1.1]">
          Comece grátis e assine quando precisar
        </h2>
        <p className="mt-5 text-lg leading-relaxed text-ink-soft">
          O tutor não paga nada. O veterinário testa com casos reais e assina o
          Pro quando a rotina pedir mais.
        </p>
      </Reveal>

      <div className="mt-14 grid gap-5 lg:grid-cols-3">
        {plans.map((plan, i) => (
          <Reveal
            as="article"
            key={plan.name}
            delay={i * 0.1}
            className={`flex flex-col rounded-2xl p-7 ${
              plan.highlight
                ? 'border-2 border-primary-600 bg-surface shadow-[0_30px_60px_-30px_rgba(0,120,103,0.45)]'
                : 'border border-line bg-surface'
            }`}
          >
            <div className="flex items-center justify-between gap-3">
              <h3 className="text-xl font-extrabold text-ink">{plan.name}</h3>
              {plan.highlight && (
                <span className="rounded-md bg-primary-600 px-2.5 py-1 text-xs font-bold text-white">
                  Mais completo
                </span>
              )}
            </div>
            <p className="mt-1 text-sm text-ink-soft">{plan.audience}</p>

            <p className="tabular mt-6 flex items-baseline gap-1.5">
              <span className="text-4xl font-black tracking-tight text-ink">
                {plan.price}
              </span>
              {plan.period && (
                <span className="text-sm text-ink-soft">{plan.period}</span>
              )}
            </p>
            <p className="mt-2 text-sm text-ink-soft">{plan.note}</p>

            <ul className="mt-6 flex flex-1 flex-col gap-2.5 border-t border-line pt-6">
              {plan.features.map((feature) => (
                <li key={feature} className="flex items-start gap-2.5 text-sm text-ink">
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-primary-600"
                    strokeWidth={2.4}
                    aria-hidden="true"
                  />
                  {feature}
                </li>
              ))}
            </ul>

            <a
              href="#lead-form"
              className={`mt-8 inline-flex h-11 items-center justify-center rounded-lg text-sm font-semibold transition-colors ${
                plan.highlight
                  ? 'bg-primary-600 text-white hover:bg-primary-700'
                  : 'border border-ink/25 text-ink hover:border-ink hover:bg-mint'
              }`}
            >
              Entrar na lista de espera
            </a>
          </Reveal>
        ))}
      </div>
      <p className="mt-6 text-sm text-ink-soft">
        Preços previstos para o lançamento.
      </p>
    </div>
  </section>
);
