import Image from 'next/image';
import { Check, GraduationCap, HeartHandshake, Stethoscope } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Reveal } from '@/components/ui/Reveal';

interface Profile {
  icon: LucideIcon;
  blob: string;
  badge: string;
  badgeTone: 'primary' | 'info' | 'purple';
  title: string;
  description: string;
  points: string[];
}

const profiles: Profile[] = [
  {
    icon: Stethoscope,
    blob: 'bg-primary-100 text-primary-600',
    badge: 'Com CRMV',
    badgeTone: 'primary',
    title: 'Médico veterinário',
    description:
      'O profissional formado e registrado, que precisa registrar atendimentos com agilidade no dia a dia.',
    points: [
      'Cadastra pacientes, tutores e atendimentos',
      'Gerencia vacinas, medicações e anexos',
      'Compartilha o histórico com o tutor do animal',
    ],
  },
  {
    icon: GraduationCap,
    blob: 'bg-info-light text-info',
    badge: 'Sem CRMV',
    badgeTone: 'info',
    title: 'Estudante de veterinária',
    description:
      'As mesmas funcionalidades, para estudo e organização acadêmica. Ao emitir o CRMV, é só atualizar o perfil.',
    points: [
      'Acompanha casos clínicos reais para estudo',
      'Selo de estudante preservado em cada atendimento',
      'Mesma conta evolui para profissional, sem recomeçar',
    ],
  },
  {
    icon: HeartHandshake,
    blob: 'bg-purple-light text-purple',
    badge: 'Grátis',
    badgeTone: 'purple',
    title: 'Tutor do pet',
    description:
      'Quem cuida do animal acompanha a saúde dele e escolhe quais veterinários podem ver o histórico.',
    points: [
      'Vê atendimentos, remédios e vacinas do pet',
      'Dá acesso ao veterinário com um QR code',
      'Tira o acesso quando quiser',
    ],
  },
];

export const Audience = () => (
  <section id="para-quem-e" className="relative overflow-hidden bg-surface">
    <div className="relative z-10 mx-auto max-w-6xl px-4 py-24 sm:px-6 sm:py-32">
      <Reveal className="max-w-2xl">
        <Eyebrow>Para quem é</Eyebrow>
        <h2 className="mt-4 text-3xl font-bold tracking-tight text-text-primary sm:text-4xl">
          Um histórico, três pessoas cuidando
        </h2>
        <p className="mt-4 text-base leading-relaxed text-text-secondary">
          O veterinário e o estudante registram os atendimentos. O tutor
          acompanha o pet e decide quem pode ver o histórico.
        </p>
      </Reveal>

      <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {profiles.map((p, i) => {
          const Icon = p.icon;

          return (
            <Reveal
              as="article"
              key={p.title}
              delay={i * 0.1}
              className="relative overflow-hidden rounded-2xl bg-surface p-7 shadow-[0_0_2px_rgba(145,158,171,0.08),0_12px_24px_-4px_rgba(145,158,171,0.12)]"
            >
              <div
                className={`absolute -right-3 -top-3 flex h-24 w-24 items-end justify-start rounded-full p-5 ${p.blob}`}
              >
                <Icon
                  className="h-8 w-8 opacity-80 ml-2.5 mb-1"
                  strokeWidth={1.8}
                  aria-hidden="true"
                />
              </div>

              <div className="relative flex items-start justify-between gap-4">
                <div>
                  <Badge tone={p.badgeTone}>{p.badge}</Badge>
                  <h3 className="mt-3 text-xl font-bold text-text-primary">
                    {p.title}
                  </h3>
                </div>
              </div>

              <p className="relative mt-2 text-sm leading-relaxed text-text-secondary pr-12">
                {p.description}
              </p>

              <ul className="relative mt-5 flex flex-col gap-2.5">
                {p.points.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 text-sm text-text-primary"
                  >
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-primary-500"
                      strokeWidth={2.4}
                      aria-hidden="true"
                    />
                    {point}
                  </li>
                ))}
              </ul>
            </Reveal>
          );
        })}
      </div>
    </div>
    <div className="pointer-events-none absolute -left-3 bottom-0 z-0 w-24 select-none opacity-80 sm:w-28 lg:left-0 lg:w-36 lg:opacity-100 xl:w-60">
      <Image
        src="/cat.png"
        alt=""
        width={886}
        height={1024}
        className="h-auto w-full -scale-x-100 object-contain"
      />
    </div>
  </section>
);
