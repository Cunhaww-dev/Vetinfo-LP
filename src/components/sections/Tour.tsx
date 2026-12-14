'use client';

import { useRef, useState } from 'react';
import type { KeyboardEvent } from 'react';
import { Check } from 'lucide-react';
import { BrowserFrame } from '@/components/ui/BrowserFrame';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Reveal } from '@/components/ui/Reveal';

interface Stop {
  id: string;
  label: string;
  title: string;
  description: string;
  points: string[];
  image: string;
  alt: string;
}

// Capturas reais do sistema, com a conta de demonstração (dados fictícios).
const stops: Stop[] = [
  {
    id: 'inicio',
    label: 'Início',
    title: 'O seu dia em uma tela',
    description:
      'Ao entrar, você vê as vacinas atrasadas, os pacientes por espécie e os atalhos para cadastrar.',
    points: [
      'Vacinas atrasadas ou vencendo em 30 dias',
      'Aviso ao tutor pelo WhatsApp em um clique',
      'Busca de paciente ou tutor com Ctrl K',
    ],
    image: '/screens/vet-inicio.webp',
    alt: 'Tela inicial do VetInfo com vacinas para avisar e gráfico de pacientes por espécie',
  },
  {
    id: 'ficha',
    label: 'Ficha do paciente',
    title: 'Tudo sobre o paciente no mesmo lugar',
    description:
      'Dados, tutor, remédios em uso, atendimentos, vacinas, fotos e anexos, separados em abas.',
    points: [
      'Espécie e raça padronizadas, do cão ao jabuti',
      'Microchip, pelagem e idade calculada',
      'Remédios em uso logo no resumo',
    ],
    image: '/screens/vet-ficha.webp',
    alt: 'Ficha do paciente Thor com dados, tutor e remédio em uso',
  },
  {
    id: 'soap',
    label: 'Atendimento SOAP',
    title: 'Atendimento organizado em SOAP',
    description:
      'Subjetivo, Objetivo, Avaliação e Plano, com peso, escore corporal, receita e anexos.',
    points: [
      'Medicações com dose, via e período',
      'Receita pronta para imprimir',
      'Exames e laudos anexados ao atendimento',
    ],
    image: '/screens/vet-soap.webp',
    alt: 'Atendimento com SOAP preenchido e medicação prescrita',
  },
  {
    id: 'vacinas',
    label: 'Vacinas',
    title: 'Carteira de vacinas sempre em dia',
    description:
      'Cada vacina guarda o fabricante, a data e a próxima dose. O sistema avisa antes de vencer.',
    points: [
      'Próxima dose calculada',
      'Ligação com o atendimento em que foi aplicada',
      'Vacinas antigas também podem ser registradas',
    ],
    image: '/screens/vet-vacinas.webp',
    alt: 'Carteira de vacinas do paciente com próximas doses',
  },
  {
    id: 'tutor',
    label: 'Área do tutor',
    title: 'O tutor decide quem vê o pet',
    description:
      'O tutor mostra um QR code na clínica e o veterinário passa a ver o histórico. Ele tira o acesso quando quiser.',
    points: [
      'Lista dos veterinários com acesso',
      'Histórico de alterações na ficha',
      'Grátis para o tutor, sempre',
    ],
    image: '/screens/tutor-acessos.webp',
    alt: 'Área do tutor com o veterinário que tem acesso ao pet e o botão de QR code',
  },
];

export const Tour = () => {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const stop = stops[active];

  // Setas trocam de aba (padrão WAI-ARIA de tabs).
  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const step = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const next = (active + step + stops.length) % stops.length;
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <section id="tour" className="relative overflow-hidden bg-surface">
      <div className="mx-auto max-w-6xl px-4 py-24 sm:px-6 sm:py-32">
        <Reveal className="max-w-2xl">
          <Eyebrow>Conheça o sistema</Eyebrow>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-text-primary sm:text-4xl">
            Veja o VetInfo por dentro
          </h2>
          <p className="mt-4 text-base leading-relaxed text-text-secondary">
            Telas reais do sistema, com pacientes de demonstração. Escolha uma
            parte para ver como ela funciona.
          </p>
        </Reveal>

        <div
          role="tablist"
          aria-label="Partes do sistema"
          onKeyDown={onKeyDown}
          className="mt-10 flex gap-2 overflow-x-auto pb-2"
        >
          {stops.map((s, i) => (
            <button
              key={s.id}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              id={`tour-tab-${s.id}`}
              type="button"
              role="tab"
              aria-selected={i === active}
              aria-controls="tour-panel"
              tabIndex={i === active ? 0 : -1}
              onClick={() => setActive(i)}
              className={`h-10 shrink-0 rounded-full px-4 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500/40 ${
                i === active
                  ? 'bg-primary-600 text-white'
                  : 'bg-grey-200 text-text-secondary hover:bg-grey-300 hover:text-text-primary'
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>

        <div
          id="tour-panel"
          role="tabpanel"
          aria-labelledby={`tour-tab-${stop.id}`}
          className="mt-8 grid items-start gap-10 lg:grid-cols-[1fr_1.9fr]"
        >
          <div key={stop.id} className="lg:pt-4">
            <h3 className="text-2xl font-bold text-text-primary">
              {stop.title}
            </h3>
            <p className="mt-3 text-base leading-relaxed text-text-secondary">
              {stop.description}
            </p>
            <ul className="mt-6 flex flex-col gap-3">
              {stop.points.map((point) => (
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
          </div>

          <BrowserFrame src={stop.image} alt={stop.alt} />
        </div>
      </div>
    </section>
  );
};
