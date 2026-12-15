'use client';

import { useActionState, useState } from 'react';
import type { FormEvent } from 'react';
import { CheckCircle2, Loader2 } from 'lucide-react';
import { submitLead } from '@/app/actions';
import { PawPattern } from '@/components/ui/PawPattern';
import { Pet } from '@/components/ui/Pet';
import { Reveal } from '@/components/ui/Reveal';
import { WaveDivider } from '@/components/ui/WaveDivider';
import {
  LIMITS,
  formatCrmv,
  formatPhone,
  initialLeadState,
  validateLead,
  type LeadFieldName,
  type LeadValues,
} from '@/lib/lead';
import { Button } from '@/components/ui/Button';
import { Field } from '@/components/ui/Field';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { Textarea } from '@/components/ui/Textarea';

// O que o VetInfo promete sobre os dados. Fica ao lado do formulário, onde a
// pessoa decide se confia.
const promises: { title: string; description: string }[] = [
  {
    title: 'Cada veterinário tem o seu espaço.',
    description: 'Os pacientes e os registros de um não aparecem para o outro.',
  },
  {
    title: 'Compartilhar é só leitura.',
    description: 'Com validade, limite de acessos e como tirar quando quiser.',
  },
  {
    title: 'O tutor dá o consentimento.',
    description: 'Para ver o pet ou usar o caso em estudo, ele autoriza antes.',
  },
];

const emptyValues: LeadValues = {
  nome: '',
  email: '',
  whatsapp: '',
  tipo: '',
  crmv: '',
  mensagem: '',
};

const FIELD_ORDER: LeadFieldName[] = [
  'nome',
  'email',
  'whatsapp',
  'tipo',
  'crmv',
  'mensagem',
];

export const LeadForm = () => {
  const [state, formAction, isPending] = useActionState(
    submitLead,
    initialLeadState,
  );
  // Os campos são controlados: depois de um erro do servidor, o que a pessoa
  // digitou continua lá (o React limpa os campos não controlados ao enviar).
  const [values, setValues] = useState<LeadValues>(emptyValues);
  // Um campo só mostra erro depois que a pessoa sai dele ou tenta enviar
  const [touched, setTouched] = useState<Partial<Record<LeadFieldName, boolean>>>({});
  const [serverErrors, setServerErrors] = useState(state.errors ?? {});
  const [lastState, setLastState] = useState(state);
  if (state !== lastState) {
    setLastState(state);
    setServerErrors(state.errors ?? {});
  }

  const liveErrors = validateLead(values);
  const errorOf = (field: LeadFieldName) =>
    touched[field] ? (liveErrors[field] ?? serverErrors[field]) : serverErrors[field];

  const change = (field: LeadFieldName, value: string) => {
    setValues((current) => ({ ...current, [field]: value }));
    // O erro do servidor some quando a pessoa mexe no campo
    setServerErrors((current) => {
      const next = { ...current };
      delete next[field];
      return next;
    });
  };
  const blur = (field: LeadFieldName) =>
    setTouched((current) => ({ ...current, [field]: true }));

  // Liga o campo à dica e ao erro, para o leitor de tela ler junto
  const describedBy = (field: LeadFieldName, hasHint = false) =>
    [hasHint && `${field}-hint`, errorOf(field) && `${field}-error`]
      .filter(Boolean)
      .join(' ') || undefined;

  // Resumo lido uma vez pelo leitor de tela quando o envio tem erro
  const [summary, setSummary] = useState('');

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    const errors = validateLead(values);
    const invalid = FIELD_ORDER.filter((field) => errors[field]);
    setSummary('');
    if (invalid.length === 0) return;
    // Tem erro: não envia, mostra todos e leva o foco ao primeiro
    event.preventDefault();
    setTouched(Object.fromEntries(FIELD_ORDER.map((f) => [f, true])));
    setSummary(
      invalid.length === 1
        ? 'Confira o campo marcado.'
        : `Confira os ${invalid.length} campos marcados.`,
    );
    document.getElementById(invalid[0])?.focus();
  };

  const crmvHint =
    values.tipo === 'profissional'
      ? 'UF e número. Exemplo: SP 45231'
      : values.tipo === 'estudante'
        ? 'Opcional para estudantes'
        : undefined;

  return (
    <section id="lead-form" className="relative overflow-hidden bg-ink">
      {/* Onda na cor das Dúvidas (bg-mint), que vem logo antes */}
      <WaveDivider flip className="relative text-mint" />
      <PawPattern
        id="lead-paws"
        className="pointer-events-none absolute inset-0 h-full w-full text-white/[0.04]"
      />
      <div className="relative mx-auto grid max-w-6xl gap-28 px-4 pb-20 pt-12 sm:px-6 sm:pb-28 sm:pt-16 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
        <Reveal>
          <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-[2.6rem] sm:leading-[1.1]">
            Entre na lista de espera
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-white/75">
            Avisamos por e-mail quando o VetInfo abrir. Só isso, sem spam.
          </p>

          <ul className="mt-10 flex flex-col gap-5 border-t border-white/15 pt-8">
            {promises.map(({ title, description }) => (
              <li key={title} className="text-[15px] leading-relaxed text-white/70">
                <strong className="font-bold text-white">{title}</strong>{' '}
                {description}
              </li>
            ))}
          </ul>
        </Reveal>

        <div className="relative">
        {/* O passarinho fica pousado em cima do formulário */}
        <Pet
          kind="passarinho"
          delay={0.2}
          className="absolute -top-[5.4rem] right-6 w-[5.5rem] sm:right-10"
        />
        <div className="rounded-2xl bg-surface p-6 sm:p-8">
        {state.status === 'success' ? (
          <div className="flex flex-col items-center py-8 text-center">
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-primary-100">
              <CheckCircle2
                className="h-8 w-8 text-primary-600"
                strokeWidth={2}
                aria-hidden="true"
              />
            </span>
            <h3 className="mt-4 text-xl font-bold text-text-primary">
              Inscrição confirmada!
            </h3>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-text-secondary">
              {state.message}
            </p>
          </div>
        ) : (
          <form
            action={formAction}
            onSubmit={onSubmit}
            noValidate
            className="grid gap-5 sm:grid-cols-2"
          >
            <div className="sm:col-span-2">
              <Field label="Nome completo" htmlFor="nome" required error={errorOf('nome')}>
                <Input
                  id="nome"
                  name="nome"
                  autoComplete="name"
                  maxLength={LIMITS.nome}
                  placeholder="Ex.: Ana Souza"
                  value={values.nome}
                  onChange={(e) => change('nome', e.target.value)}
                  onBlur={() => blur('nome')}
                  invalid={!!errorOf('nome')}
                  aria-required="true"
                  aria-describedby={describedBy('nome')}
                />
              </Field>
            </div>

            <Field label="E-mail" htmlFor="email" required error={errorOf('email')}>
              <Input
                id="email"
                name="email"
                type="email"
                inputMode="email"
                autoComplete="email"
                spellCheck={false}
                maxLength={LIMITS.email}
                placeholder="voce@email.com"
                value={values.email}
                onChange={(e) => change('email', e.target.value.trim())}
                onBlur={() => blur('email')}
                invalid={!!errorOf('email')}
                aria-required="true"
                aria-describedby={describedBy('email')}
              />
            </Field>

            <Field label="WhatsApp" htmlFor="whatsapp" required error={errorOf('whatsapp')}>
              <Input
                id="whatsapp"
                name="whatsapp"
                type="tel"
                inputMode="tel"
                autoComplete="tel-national"
                placeholder="(11) 98765-4321"
                value={values.whatsapp}
                onChange={(e) => change('whatsapp', formatPhone(e.target.value))}
                onBlur={() => blur('whatsapp')}
                invalid={!!errorOf('whatsapp')}
                aria-required="true"
                aria-describedby={describedBy('whatsapp')}
              />
            </Field>

            <Field label="Você é" htmlFor="tipo" required error={errorOf('tipo')}>
              <Select
                id="tipo"
                name="tipo"
                value={values.tipo}
                onChange={(e) => {
                  change('tipo', e.target.value);
                  blur('tipo');
                }}
                onBlur={() => blur('tipo')}
                invalid={!!errorOf('tipo')}
                aria-required="true"
                aria-describedby={describedBy('tipo')}
              >
                <option value="">Selecione</option>
                <option value="profissional">Médico veterinário</option>
                <option value="estudante">Estudante de veterinária</option>
                <option value="tutor">Tutor de pet</option>
              </Select>
            </Field>

            {values.tipo !== 'tutor' && (
              <Field
                label="CRMV"
                htmlFor="crmv"
                required={values.tipo === 'profissional'}
                error={errorOf('crmv')}
                hint={crmvHint}
              >
                <Input
                  id="crmv"
                  name="crmv"
                  autoComplete="off"
                  autoCapitalize="characters"
                  maxLength={9}
                  placeholder="SP 45231"
                  value={values.crmv}
                  onChange={(e) => change('crmv', formatCrmv(e.target.value))}
                  onBlur={() => blur('crmv')}
                  invalid={!!errorOf('crmv')}
                  aria-required={values.tipo === 'profissional'}
                  aria-describedby={describedBy('crmv', !!crmvHint)}
                />
              </Field>
            )}

            <div className="sm:col-span-2">
              <Field
                label="Mensagem"
                htmlFor="mensagem"
                error={errorOf('mensagem')}
                hint={`Opcional. ${values.mensagem.length} de ${LIMITS.mensagem} caracteres`}
              >
                <Textarea
                  id="mensagem"
                  name="mensagem"
                  maxLength={LIMITS.mensagem}
                  placeholder="Ex.: Atendo pequenos animais e quero organizar o histórico dos meus pacientes."
                  value={values.mensagem}
                  onChange={(e) => change('mensagem', e.target.value)}
                  onBlur={() => blur('mensagem')}
                  invalid={!!errorOf('mensagem')}
                  aria-describedby={describedBy('mensagem', true)}
                />
              </Field>
            </div>

            {/* Honeypot: escondido de pessoas, robôs preenchem */}
            <div aria-hidden="true" className="hidden">
              <label htmlFor="empresa">Empresa</label>
              <input id="empresa" name="empresa" tabIndex={-1} autoComplete="off" />
            </div>

            <p role="alert" className="text-sm font-medium text-error-text empty:hidden sm:col-span-2">
              {summary || (state.status === 'error' ? state.message : '')}
            </p>

            <div className="sm:col-span-2">
              <Button
                type="submit"
                size="lg"
                disabled={isPending}
                className="w-full rounded-lg"
              >
                {isPending && (
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                )}
                {isPending ? 'Enviando...' : 'Entrar na lista de espera'}
              </Button>
            </div>
          </form>
        )}
        </div>
        </div>
      </div>
    </section>
  );
};
