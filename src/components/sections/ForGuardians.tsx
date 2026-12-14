import { BellRing, History, QrCode, ShieldCheck } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { PhoneFrame } from '@/components/ui/PhoneFrame';
import { Reveal } from '@/components/ui/Reveal';

interface Benefit {
  icon: LucideIcon;
  title: string;
  description: string;
}

const benefits: Benefit[] = [
  {
    icon: History,
    title: 'O histórico do pet no celular',
    description:
      'Consultas, diagnósticos, remédios e vacinas, do jeito que o veterinário registrou.',
  },
  {
    icon: QrCode,
    title: 'Trocou de veterinário? Leve tudo junto',
    description:
      'Mostre o QR code na clínica nova. O veterinário vê o histórico e não começa do zero.',
  },
  {
    icon: ShieldCheck,
    title: 'Você decide quem vê',
    description:
      'Veja quais veterinários têm acesso e tire o acesso de qualquer um, quando quiser.',
  },
  {
    icon: BellRing,
    title: 'Menos vacina esquecida',
    description:
      'O veterinário vê as doses vencendo e avisa você pelo WhatsApp antes do prazo.',
  },
];

export const ForGuardians = () => (
  <section id="para-o-tutor" className="relative overflow-hidden">
    <div className="mx-auto grid max-w-6xl items-center gap-14 px-4 py-24 sm:px-6 sm:py-32 lg:grid-cols-[1.1fr_1fr]">
      <div>
        <Reveal>
          <Eyebrow>Para o tutor e o pet</Eyebrow>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-text-primary sm:text-4xl">
            A saúde do pet não se perde entre uma clínica e outra
          </h2>
          <p className="mt-4 text-base leading-relaxed text-text-secondary">
            O tutor cria uma conta grátis e acompanha o pet. Quando ele muda de
            cidade ou de clínica, o histórico vai junto.
          </p>
        </Reveal>

        <ul className="mt-10 grid gap-x-8 gap-y-8 sm:grid-cols-2">
          {benefits.map(({ icon: Icon, title, description }, i) => (
            <Reveal as="li" key={title} delay={i * 0.06}>
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent-100">
                <Icon
                  className="h-5 w-5 text-accent-700"
                  strokeWidth={1.8}
                  aria-hidden="true"
                />
              </span>
              <h3 className="mt-3 text-base font-bold text-text-primary">
                {title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-text-secondary">
                {description}
              </p>
            </Reveal>
          ))}
        </ul>
      </div>

      <Reveal delay={0.1} className="relative flex items-start justify-center gap-5">
        <div
          aria-hidden="true"
          className="absolute inset-x-10 top-10 bottom-10 rounded-full bg-primary-300/30 blur-3xl"
        />
        <PhoneFrame
          src="/screens/tutor-ficha-celular.webp"
          alt="Celular com o histórico de atendimentos do Thor na área do tutor"
          className="relative w-44 sm:w-56"
        />
        <PhoneFrame
          src="/screens/tutor-qr-celular.webp"
          alt="Celular com o QR code que dá acesso ao Thor para um veterinário"
          className="relative mt-16 w-44 sm:w-56"
        />
      </Reveal>
    </div>
  </section>
);
