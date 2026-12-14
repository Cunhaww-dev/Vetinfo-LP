import Image from 'next/image';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Reveal } from '@/components/ui/Reveal';
import { FaqItem } from '@/components/sections/FaqItem';

interface QA {
  question: string;
  answer: string;
}

const items: QA[] = [
  {
    question: 'O Vetinfo é um sistema de gestão de clínica?',
    answer:
      'Não. Ele é um prontuário pessoal e individual. Não administra agenda, estoque, faturamento nem múltiplos funcionários, o foco é registrar atendimentos e acompanhar a vida clínica de cada paciente.',
  },
  {
    question: 'Preciso de CRMV para usar?',
    answer:
      'Não para estudantes. Veterinário e estudante usam o sistema com as mesmas funcionalidades; o estudante se cadastra sem CRMV e, ao se formar, apenas atualiza o perfil, sem criar uma conta nova.',
  },
  {
    question: 'Posso cadastrar um animal sem tutor?',
    answer:
      'Sim. O vínculo com o tutor é opcional, o que permite atender animais de ONGs, resgates ou sem responsável definido.',
  },
  {
    question: 'Como funciona o compartilhamento de dados?',
    answer:
      'Sempre em modo somente leitura, com código único, expiração e limite de acessos. Com o tutor, o acesso é direto ao próprio animal; para estudo com terceiros, é necessário o consentimento explícito do tutor.',
  },
  {
    question: 'O tutor paga alguma coisa?',
    answer:
      'Não. A conta de tutor é grátis, sempre. O tutor acompanha o pet, dá acesso ao veterinário com um QR code e tira o acesso quando quiser.',
  },
  {
    question: 'Quanto custa para o veterinário?',
    answer:
      'Dá para começar grátis, com até 2 tutores e 2 pacientes por tutor. O plano Pro libera tudo sem limite e custa R$ 19,99 por mês. Quem entra na lista de espera ganha um preço menor no lançamento.',
  },
  {
    question: 'Quando o VetInfo abre?',
    answer:
      'O sistema está em testes finais. Quem entra na lista de espera recebe o convite primeiro, por e-mail.',
  },
];

export const Faq = () => (
  <section id="faq" className="relative overflow-hidden bg-surface">
    <div className="relative z-10 mx-auto max-w-3xl px-4 py-24 sm:px-6 sm:py-32">
      <Reveal className="max-w-2xl">
        <Eyebrow>Dúvidas frequentes</Eyebrow>
        <h2 className="mt-4 text-3xl font-bold tracking-tight text-text-primary sm:text-4xl">
          O que costumam perguntar
        </h2>
      </Reveal>

      <div className="mt-12 flex flex-col gap-3">
        {items.map(({ question, answer }, i) => (
          <Reveal key={question} delay={i * 0.06}>
            <FaqItem question={question} answer={answer} />
          </Reveal>
        ))}
      </div>
    </div>

    <div className="pointer-events-none absolute -right-3 bottom-0 z-0 w-28 select-none opacity-80 sm:w-32 lg:right-0 lg:w-44 lg:opacity-100 xl:w-56">
      <Image
        src="/dog.png"
        alt=""
        width={733}
        height={1024}
        className="h-auto w-full object-contain"
      />
    </div>
  </section>
);
