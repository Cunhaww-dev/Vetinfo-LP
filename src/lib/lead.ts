// Tipos e estado do formulário de lead. Ficam fora de actions.ts porque
// um arquivo "use server" só pode exportar funções async.

export type UserKind = "profissional" | "estudante" | "tutor";

export const KIND_LABEL: Record<UserKind, string> = {
  profissional: "Médico veterinário",
  estudante: "Estudante de veterinária",
  tutor: "Tutor de pet",
};

export type LeadFieldName =
  | "nome"
  | "email"
  | "tipo"
  | "crmv"
  | "whatsapp"
  | "mensagem";

export interface LeadState {
  status: "idle" | "success" | "error";
  message?: string;
  errors?: Partial<Record<LeadFieldName, string>>;
}

export const initialLeadState: LeadState = { status: "idle" };
