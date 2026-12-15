import { Reveal } from '@/components/ui/Reveal';
import { PhoneFrame } from '@/components/ui/PhoneFrame';

interface Benefit {
  title: string;
  description: string;
}

const benefits: Benefit[] = [
  {
    title: 'O histórico do pet no celular.',
    description:
      'Consultas, diagnósticos, remédios e vacinas, do jeito que o veterinário registrou.',
  },
  {
    title: 'Trocou de clínica? O histórico vai junto.',
    description:
      'Mostre o QR code na clínica nova. Se o veterinário usa o VetInfo, ele vê o histórico e não começa do zero.',
  },
  {
    title: 'Você decide quem vê.',
    description:
      'Veja quais veterinários têm acesso e tire o acesso de qualquer um, quando quiser.',
  },
  {
    title: 'Menos vacina esquecida.',
    description:
      'O veterinário vê as doses vencendo e avisa você pelo WhatsApp antes do prazo.',
  },
];

export const ForGuardians = () => (
  <section id="para-o-tutor" className="overflow-hidden bg-surface">
    <div className="mx-auto grid max-w-6xl items-center gap-14 px-4 py-20 sm:px-6 sm:py-28 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
      <div className="order-2 flex items-start justify-center gap-4 sm:gap-6 lg:order-1">
        <PhoneFrame
          src="/screens/tutor-ficha-celular.webp"
          alt="Celular com o histórico de atendimentos do Thor na área do tutor"
          className="w-40 sm:w-56"
        />
        <PhoneFrame
          src="/screens/tutor-qr-celular.webp"
          alt="Celular com o QR code que dá acesso ao Thor para um veterinário"
          className="mt-14 w-40 sm:w-56"
        />
      </div>

      <Reveal className="order-1 lg:order-2">
        <h2 className="text-3xl font-extrabold tracking-tight text-ink sm:text-[2.6rem] sm:leading-[1.1]">
          A saúde do pet não se perde entre uma clínica e outra
        </h2>
        <p className="mt-5 text-lg leading-relaxed text-ink-soft">
          O tutor cria uma conta grátis e acompanha o pet. Quando muda de
          cidade ou de veterinário, o histórico vai com ele.
        </p>

        <ul className="mt-9 flex flex-col gap-5">
          {benefits.map(({ title, description }) => (
            <li key={title} className="text-[15px] leading-relaxed text-ink-soft">
              <strong className="font-bold text-ink">{title}</strong>{' '}
              {description}
            </li>
          ))}
        </ul>
      </Reveal>
    </div>
  </section>
);
