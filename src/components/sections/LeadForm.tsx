'use client';

import { useActionState, useState } from 'react';
import { CheckCircle2, Loader2 } from 'lucide-react';
import { submitLead } from '@/app/actions';
import { initialLeadState } from '@/lib/lead';
import { Button } from '@/components/ui/Button';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Reveal } from '@/components/ui/Reveal';
import { Field } from '@/components/ui/Field';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { Textarea } from '@/components/ui/Textarea';

export const LeadForm = () => {
  const [state, formAction, isPending] = useActionState(
    submitLead,
    initialLeadState,
  );
  const [tipo, setTipo] = useState('');
  const errors = state.errors ?? {};

  return (
    <section
      id="lead-form"
      className="mx-auto max-w-3xl px-4 py-24 sm:px-6 sm:py-32"
    >
      <Reveal className="max-w-2xl">
        <Eyebrow>Lista de espera</Eyebrow>
        <h2 className="mt-4 text-3xl font-bold tracking-tight text-text-primary sm:text-4xl">
          Garanta seu acesso antecipado
        </h2>
        <p className="mt-4 text-base leading-relaxed text-text-secondary">
          Deixe seus dados e avisaremos assim que o VetInfo abrir. Sem spam,
          apenas o convite quando estiver pronto. Veterinários da lista ganham
          preço de lançamento no plano Pro.
        </p>
      </Reveal>

      <Reveal
        delay={0.05}
        className="mt-10 rounded-3xl bg-surface p-6 shadow-[0_0_2px_rgba(145,158,171,0.08),0_12px_24px_-4px_rgba(145,158,171,0.12)] sm:p-8"
      >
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
            noValidate
            className="grid gap-5 sm:grid-cols-2"
          >
            <div className="sm:col-span-2">
              <Field
                label="Nome completo"
                htmlFor="nome"
                required
                error={errors.nome}
              >
                <Input
                  id="nome"
                  name="nome"
                  placeholder="Ex.: Ana Souza"
                  invalid={!!errors.nome}
                />
              </Field>
            </div>

            <Field label="E-mail" htmlFor="email" required error={errors.email}>
              <Input
                id="email"
                name="email"
                type="email"
                placeholder="voce@email.com"
                invalid={!!errors.email}
              />
            </Field>

            <Field
              label="WhatsApp"
              htmlFor="whatsapp"
              required
              error={errors.whatsapp}
            >
              <Input
                id="whatsapp"
                name="whatsapp"
                type="tel"
                placeholder="(11) 98765-4321"
                invalid={!!errors.whatsapp}
              />
            </Field>

            <Field label="Você é" htmlFor="tipo" required error={errors.tipo}>
              <Select
                id="tipo"
                name="tipo"
                value={tipo}
                onChange={(e) => setTipo(e.target.value)}
                invalid={!!errors.tipo}
              >
                <option value="">Selecione</option>
                <option value="profissional">Médico veterinário</option>
                <option value="estudante">Estudante de veterinária</option>
                <option value="tutor">Tutor de pet</option>
              </Select>
            </Field>

            <Field
              label="CRMV"
              htmlFor="crmv"
              required={tipo === 'profissional'}
              error={errors.crmv}
              hint={
                tipo === 'profissional'
                  ? 'Ex.: SP 45231'
                  : tipo === 'tutor'
                    ? 'Tutor não precisa de CRMV'
                    : 'Opcional para estudantes'
              }
            >
              <Input
                id="crmv"
                name="crmv"
                placeholder="UF + número"
                invalid={!!errors.crmv}
              />
            </Field>

            <div className="sm:col-span-2">
              <Field
                label="Mensagem"
                htmlFor="mensagem"
                hint="Opcional, conte como pretende usar o Vetinfo"
              >
                <Textarea
                  id="mensagem"
                  name="mensagem"
                  placeholder="Ex.: Atendo pequenos animais e quero organizar o histórico dos meus pacientes."
                />
              </Field>
            </div>

            {/* Honeypot: escondido de pessoas, robôs preenchem */}
            <div aria-hidden="true" className="hidden">
              <label htmlFor="empresa">Empresa</label>
              <input id="empresa" name="empresa" tabIndex={-1} autoComplete="off" />
            </div>

            {state.status === 'error' && state.message && (
              <p role="alert" className="text-sm text-error sm:col-span-2">
                {state.message}
              </p>
            )}

            <div className="sm:col-span-2">
              <Button
                type="submit"
                size="lg"
                disabled={isPending}
                className="w-full"
              >
                {isPending && (
                  <Loader2
                    className="h-4 w-4 animate-spin"
                    aria-hidden="true"
                  />
                )}
                {isPending ? 'Enviando...' : 'Entrar na lista de espera'}
              </Button>
            </div>
          </form>
        )}
      </Reveal>
    </section>
  );
};
