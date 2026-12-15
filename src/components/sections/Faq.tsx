import { FaqItem } from '@/components/sections/FaqItem';
import { PawPattern } from '@/components/ui/PawPattern';
import { Pet } from '@/components/ui/Pet';
import { Reveal } from '@/components/ui/Reveal';

interface QA {
  question: string;
  answer: string;
}

const items: QA[] = [
  {
    question: 'O VetInfo é um sistema de gestão de clínica?',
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
      'Dá para começar grátis, com até 2 tutores e 2 pacientes por tutor. O plano Pro libera tudo sem limite e deve custar R$ 19,99 por mês no lançamento.',
  },
  {
    question: 'Quando o VetInfo abre?',
    answer:
      'O sistema está em testes finais. Quem entra na lista de espera recebe o convite primeiro, por e-mail.',
  },
];

// Título e o gato à esquerda, perguntas à direita. Patinhas bem claras no
// fundo, a mesma textura do topo.
export const Faq = () => (
  <section id="faq" className="relative overflow-hidden bg-mint">
    <PawPattern
      id="faq-paws"
      className="pointer-events-none absolute inset-0 h-full w-full text-primary-600/[0.06]"
    />
    <div className="relative mx-auto grid max-w-6xl gap-10 px-4 py-20 sm:px-6 sm:py-28 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
      <div className="flex items-end justify-between gap-6 lg:flex-col lg:items-start lg:justify-start">
        <Reveal>
          <h2 className="text-3xl font-extrabold tracking-tight text-ink sm:text-[2.6rem] sm:leading-[1.1]">
            Dúvidas comuns
          </h2>
          <p className="mt-4 max-w-xs text-[15px] leading-relaxed text-ink-soft">
            Não achou a sua? Escreva para{' '}
            <a
              href="mailto:contato@vetinfo.com.br"
              className="font-semibold text-primary-700 underline decoration-primary-500/40 underline-offset-4 hover:decoration-primary-600"
            >
              contato@vetinfo.com.br
            </a>
            .
          </p>
        </Reveal>
        <Pet
          kind="gato"
          tilt="left"
          className="w-24 shrink-0 sm:w-28 lg:mt-12 lg:w-40"
        />
      </div>

      <div className="border-t border-ink/15">
        {items.map(({ question, answer }) => (
          <FaqItem key={question} question={question} answer={answer} />
        ))}
      </div>
    </div>
  </section>
);
