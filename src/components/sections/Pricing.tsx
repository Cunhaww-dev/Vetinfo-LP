import { Check } from 'lucide-react';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Reveal } from '@/components/ui/Reveal';
import {
  FREE_LIMITS,
  LAUNCH_PRICE,
  PRO_PRICE,
  formatBRL,
} from '@/lib/pricing';

interface Plan {
  name: string;
  audience: string;
  price: string;
  oldPrice?: string;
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
    price: formatBRL(0),
    period: '/mês',
    note: 'Para conhecer o sistema com casos reais.',
    features: [
      `Até ${FREE_LIMITS.guardians} tutores`,
      `Até ${FREE_LIMITS.patientsPerGuardian} pacientes por tutor`,
      'Atendimentos com SOAP, vacinas e medicações',
      'Todas as telas do sistema',
    ],
  },
  {
    name: 'Pro',
    audience: 'Para o dia a dia do veterinário',
    price: formatBRL(LAUNCH_PRICE ?? PRO_PRICE),
    oldPrice: LAUNCH_PRICE ? formatBRL(PRO_PRICE) : undefined,
    period: '/mês',
    note: LAUNCH_PRICE
      ? 'Preço de lançamento para quem entrar na lista de espera.'
      : 'Quem entrar na lista de espera ganha um preço menor no lançamento.',
    features: [
      'Tutores e pacientes sem limite',
      'Atendimentos sem limite',
      'Anexos, fotos e receitas',
      'Tudo o que tem no plano Inicial',
    ],
    highlight: true,
  },
];

export const Pricing = () => (
  <section id="planos" className="mx-auto max-w-6xl px-4 py-24 sm:px-6 sm:py-32">
    <Reveal className="max-w-2xl">
      <Eyebrow>Planos e preços</Eyebrow>
      <h2 className="mt-4 text-3xl font-bold tracking-tight text-text-primary sm:text-4xl">
        Comece grátis e assine quando precisar
      </h2>
      <p className="mt-4 text-base leading-relaxed text-text-secondary">
        O tutor não paga nada. O veterinário testa com casos reais e assina o
        Pro quando a rotina pedir mais.
      </p>
    </Reveal>

    <div className="mt-14 grid gap-5 lg:grid-cols-3">
      {plans.map((plan, i) => (
        <Reveal
          as="article"
          key={plan.name}
          delay={i * 0.08}
          className={`relative flex flex-col rounded-3xl p-7 ${
            plan.highlight
              ? 'bg-gradient-to-br from-primary-600 to-primary-800 text-white shadow-[0_24px_48px_-12px_rgba(0,75,80,0.45)]'
              : 'bg-surface shadow-[0_0_2px_rgba(145,158,171,0.08),0_12px_24px_-4px_rgba(145,158,171,0.12)]'
          }`}
        >
          <div className="flex items-center justify-between gap-3">
            <h3 className="text-xl font-bold">{plan.name}</h3>
            {plan.highlight && (
              <span className="rounded-full bg-accent-400 px-3 py-1 text-xs font-bold text-grey-900">
                Lançamento
              </span>
            )}
          </div>
          <p
            className={`mt-1 text-sm ${plan.highlight ? 'text-white/80' : 'text-text-secondary'}`}
          >
            {plan.audience}
          </p>

          <p className="mt-6 flex items-baseline gap-2">
            {plan.oldPrice && (
              <s className="text-base text-white/60">{plan.oldPrice}</s>
            )}
            <span className="text-4xl font-extrabold tracking-tight">
              {plan.price}
            </span>
            {plan.period && (
              <span
                className={`text-sm ${plan.highlight ? 'text-white/80' : 'text-text-secondary'}`}
              >
                {plan.period}
              </span>
            )}
          </p>
          <p
            className={`mt-2 text-sm ${plan.highlight ? 'text-accent-300' : 'text-text-secondary'}`}
          >
            {plan.note}
          </p>

          <ul className="mt-6 flex flex-1 flex-col gap-2.5">
            {plan.features.map((feature) => (
              <li key={feature} className="flex items-start gap-2.5 text-sm">
                <Check
                  className={`mt-0.5 h-4 w-4 shrink-0 ${plan.highlight ? 'text-accent-400' : 'text-primary-500'}`}
                  strokeWidth={2.4}
                  aria-hidden="true"
                />
                {feature}
              </li>
            ))}
          </ul>

          <a
            href="#lead-form"
            className={`mt-8 inline-flex h-11 items-center justify-center rounded-full text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${
              plan.highlight
                ? 'bg-accent-500 text-grey-900 hover:bg-accent-600 focus-visible:ring-accent-400'
                : 'border-2 border-primary-600 text-primary-700 hover:bg-primary-100 focus-visible:ring-primary-500/40'
            }`}
          >
            Entrar na lista de espera
          </a>
        </Reveal>
      ))}
    </div>
  </section>
);
