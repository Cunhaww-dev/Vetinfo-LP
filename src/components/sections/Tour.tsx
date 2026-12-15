'use client';

import { Reveal } from '@/components/ui/Reveal';
import { useRef, useState } from 'react';
import type { KeyboardEvent } from 'react';
import { BrowserFrame } from '@/components/ui/BrowserFrame';

interface Stop {
  id: string;
  label: string;
  description: string;
  image: string;
  alt: string;
}

// Capturas reais do sistema, com a conta de demonstração (dados fictícios).
const stops: Stop[] = [
  {
    id: 'inicio',
    label: 'Início',
    description:
      'As vacinas atrasadas ou vencendo em 30 dias, com o aviso ao tutor pelo WhatsApp. Busca de paciente ou tutor com Ctrl K.',
    image: '/screens/vet-inicio.webp',
    alt: 'Tela inicial do VetInfo com vacinas para avisar e gráfico de pacientes por espécie',
  },
  {
    id: 'ficha',
    label: 'Ficha do paciente',
    description:
      'Dados, tutor, remédios em uso, atendimentos, vacinas, fotos e anexos, em abas. Espécie e raça padronizadas, do cão ao jabuti.',
    image: '/screens/vet-ficha.webp',
    alt: 'Ficha do paciente Thor com dados, tutor e remédio em uso',
  },
  {
    id: 'soap',
    label: 'Atendimento em SOAP',
    description:
      'Subjetivo, Objetivo, Avaliação e Plano, com peso, temperatura e escore corporal. Medicações com dose, via e período, e a receita pronta para imprimir.',
    image: '/screens/vet-soap.webp',
    alt: 'Atendimento com SOAP preenchido e medicação prescrita',
  },
  {
    id: 'vacinas',
    label: 'Vacinas',
    description:
      'Fabricante, lote, data e próxima dose de cada vacina, ligada ao atendimento em que foi aplicada. Vacinas antigas também entram.',
    image: '/screens/vet-vacinas.webp',
    alt: 'Carteira de vacinas do paciente com próximas doses',
  },
  {
    id: 'tutor',
    label: 'Área do tutor',
    description:
      'O tutor mostra um QR code na clínica e o veterinário passa a ver o histórico. Ele vê quem tem acesso e tira quando quiser.',
    image: '/screens/tutor-acessos.webp',
    alt: 'Área do tutor com o veterinário que tem acesso ao pet e o botão de QR code',
  },
];

export const Tour = () => {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const stop = stops[active];

  // Teclado das abas (padrão WAI-ARIA): as setas andam uma, Home e End vão
  // para a primeira e a última. Cima e baixo também, porque no computador a
  // lista fica em coluna.
  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const last = stops.length - 1;
    const moves: Record<string, number> = {
      ArrowRight: (active + 1) % stops.length,
      ArrowDown: (active + 1) % stops.length,
      ArrowLeft: (active - 1 + stops.length) % stops.length,
      ArrowUp: (active - 1 + stops.length) % stops.length,
      Home: 0,
      End: last,
    };
    const next = moves[e.key];
    if (next === undefined) return;
    e.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <section id="tour" className="bg-mint">
      <div className="mx-auto max-w-6xl px-4 pb-20 pt-10 sm:px-6 sm:pb-28 sm:pt-14">
        <Reveal>
        <h2 className="max-w-2xl text-3xl font-extrabold tracking-tight text-ink sm:text-[2.6rem] sm:leading-[1.1]">
          As telas de verdade, com pacientes de exemplo
        </h2>
        </Reveal>

        <div className="mt-12 grid items-start gap-8 lg:grid-cols-[17rem_1fr] lg:gap-12">
          <div
            role="tablist"
            aria-label="Partes do sistema"
            onKeyDown={onKeyDown}
            className="flex flex-wrap gap-2 lg:flex-col lg:flex-nowrap lg:gap-0 lg:border-l-2 lg:border-line"
          >
            {stops.map((s, i) => {
              const selected = i === active;
              return (
                <button
                  key={s.id}
                  ref={(el) => {
                    tabs.current[i] = el;
                  }}
                  id={`tour-tab-${s.id}`}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-controls="tour-panel"
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActive(i)}
                  className={`min-h-11 shrink-0 rounded-lg px-4 py-3 text-left text-sm font-semibold transition-colors lg:-ml-0.5 lg:rounded-none lg:border-l-2 lg:py-4 lg:pl-5 ${
                    selected
                      ? 'bg-ink text-white lg:border-primary-600 lg:bg-transparent lg:text-ink'
                      : 'bg-surface text-ink-soft hover:text-ink lg:border-transparent lg:bg-transparent'
                  }`}
                >
                  <span className="lg:text-base">{s.label}</span>
                </button>
              );
            })}
          </div>

          <div
            id="tour-panel"
            role="tabpanel"
            aria-labelledby={`tour-tab-${stop.id}`}
          >
            <p className="mb-5 max-w-3xl text-base leading-relaxed text-ink-soft">
              {stop.description}
            </p>
            <BrowserFrame src={stop.image} alt={stop.alt} />
          </div>
        </div>
      </div>
    </section>
  );
};
