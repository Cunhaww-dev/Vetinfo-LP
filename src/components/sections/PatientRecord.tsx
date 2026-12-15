import Image from 'next/image'

// A ficha de um paciente de exemplo, montada em HTML (não é imagem). É o
// destaque da página: mostra o que o VetInfo guarda, com o vocabulário da
// clínica. Os dados são os mesmos do Thor das capturas, todos fictícios.

const soap = [
  { letter: 'S', text: 'Mancando da pata traseira esquerda há 2 dias' },
  { letter: 'O', text: '29,9 kg, 38,6 °C, dor ao estender o joelho' },
  { letter: 'A', text: 'Entorse leve, sem lesão de ligamento' },
  { letter: 'P', text: 'Meloxicam por 5 dias e repouso. Raio-X se não melhorar' },
];

// Cada linha entra um pouco depois da outra (classe .record-line no CSS)
const delay = (step: number) => ({ animationDelay: `${0.25 + step * 0.12}s` });

export const PatientRecord = () => (
  <figure className="w-full">
    <div className="overflow-hidden rounded-2xl border border-line bg-surface shadow-[0_30px_60px_-30px_rgba(15,46,43,0.35)]">
      <div className="flex items-center gap-3 border-b border-line bg-mint px-5 py-4">
        <Image
          src="/pets/thor.webp"
          alt="Foto do Thor, um Labrador chocolate"
          width={176}
          height={176}
          className="h-14 w-14 rounded-xl object-cover"
        />
        <div className="min-w-0">
          <p className="text-lg font-extrabold leading-tight text-ink">Thor</p>
          <p className="tabular text-sm text-ink-soft">
            Cão, Labrador, 7 anos, 29,9 kg
          </p>
        </div>
      </div>

      <ol className="tabular relative px-5 py-5">

        <li className="record-line relative grid grid-cols-[3.5rem_1fr] gap-x-5 pb-5" style={delay(0)}>
          <span className="pt-0.5 text-xs font-semibold text-ink-soft">
            03 jan
          </span>
          <div className="relative">
            <span
              aria-hidden="true"
              className="absolute -bottom-[1.625rem] -left-[1.3rem] top-3 w-px bg-line"
            />
            <span
              aria-hidden="true"
              className="absolute -left-[1.6rem] top-1.5 h-2.5 w-2.5 rounded-full bg-accent-500 ring-4 ring-surface"
            />
            <p className="text-sm font-bold text-ink">
              Vacina V10, próxima dose
            </p>
            <p className="mt-1 inline-flex rounded-md bg-accent-100 px-2 py-0.5 text-xs font-semibold text-[#8a4a0f]">
              Dose vencendo
            </p>
          </div>
        </li>

        <li className="record-line relative grid grid-cols-[3.5rem_1fr] gap-x-5 pb-5" style={delay(1)}>
          <span className="pt-0.5 text-xs font-semibold text-ink-soft">
            15 nov
          </span>
          <div className="relative">
            <span
              aria-hidden="true"
              className="absolute -bottom-[1.625rem] -left-[1.3rem] top-3 w-px bg-line"
            />
            <span
              aria-hidden="true"
              className="absolute -left-[1.6rem] top-1.5 h-2.5 w-2.5 rounded-full bg-primary-500 ring-4 ring-surface"
            />
            <p className="text-sm font-bold text-ink">Consulta</p>
            <dl className="mt-2 flex flex-col gap-1.5">
              {soap.map((line, i) => (
                <div
                  key={line.letter}
                  className="record-line flex items-start gap-2.5"
                  style={delay(1.6 + i * 0.7)}
                >
                  <dt className="flex h-5 w-5 shrink-0 items-center justify-center rounded bg-primary-100 text-[11px] font-black text-primary-700">
                    {line.letter}
                  </dt>
                  <dd className="text-[13px] leading-5 text-ink-soft">
                    {line.text}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </li>

        <li className="record-line relative grid grid-cols-[3.5rem_1fr] gap-x-5 pb-5" style={delay(5)}>
          <span className="pt-0.5 text-xs font-semibold text-ink-soft">
            15 nov
          </span>
          <div className="relative">
            <span
              aria-hidden="true"
              className="absolute -bottom-[1.625rem] -left-[1.3rem] top-3 w-px bg-line"
            />
            <span
              aria-hidden="true"
              className="absolute -left-[1.6rem] top-1.5 h-2.5 w-2.5 rounded-full bg-primary-500 ring-4 ring-surface"
            />
            <p className="text-sm font-bold text-ink">Meloxicam 2 mg</p>
            <p className="text-[13px] text-ink-soft">
              0,1 mg/kg, 1 vez ao dia, de 15/11 a 20/11
            </p>
          </div>
        </li>

        <li className="record-line relative grid grid-cols-[3.5rem_1fr] gap-x-5" style={delay(6)}>
          <span className="pt-0.5 text-xs font-semibold text-ink-soft">
            21 set
          </span>
          <div className="relative">
            <span
              aria-hidden="true"
              className="absolute -left-[1.6rem] top-1.5 h-2.5 w-2.5 rounded-full bg-grey-400 ring-4 ring-surface"
            />
            <p className="text-sm font-bold text-ink">Consulta de rotina</p>
            <p className="text-[13px] text-ink-soft">30,8 kg, sem alterações</p>
          </div>
        </li>
      </ol>

      <div className="border-t border-line px-5 py-3 text-xs text-ink-soft">
        Registrado por Dra. Ana Souza, CRMV-SP 12345
      </div>
    </div>
    <figcaption className="mt-3 text-center text-xs text-white/75">
      Exemplo de ficha, com dados fictícios
    </figcaption>
  </figure>
);
