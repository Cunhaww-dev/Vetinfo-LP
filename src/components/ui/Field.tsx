import type { ReactNode } from "react";

interface FieldProps {
  label: string;
  htmlFor: string;
  required?: boolean;
  error?: string;
  hint?: string;
  children: ReactNode;
}

export const Field = ({
  label,
  htmlFor,
  required = false,
  error,
  hint,
  children,
}: FieldProps) => (
  <div className="flex flex-col gap-1.5">
    <label htmlFor={htmlFor} className="text-sm font-semibold text-text-primary">
      {label}
      {required && (
        <span className="text-error-text" aria-hidden="true">
          {" "}
          *
        </span>
      )}
    </label>
    {children}
    {/* A dica fica sempre visível; o erro aparece embaixo dela. Sem
        role="alert" aqui: o resumo do formulário avisa o leitor de tela. */}
    {hint && (
      <span id={`${htmlFor}-hint`} className="text-xs text-ink-soft">
        {hint}
      </span>
    )}
    {error && (
      <span id={`${htmlFor}-error`} className="text-xs font-medium text-error-text">
        {error}
      </span>
    )}
  </div>
);
