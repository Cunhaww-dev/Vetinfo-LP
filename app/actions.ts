"use server";

export type UserKind = "profissional" | "estudante";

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

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
// CRMV: 2 letras de UF + número (ex.: SP 45231). Só validação de formato,
// o DER registra que não há API pública do CFMV para verificar de fato.
const CRMV_RE = /^[A-Za-z]{2}[\s-]?\d{3,7}$/;

const str = (value: FormDataEntryValue | null): string =>
  typeof value === "string" ? value.trim() : "";

export async function submitLead(
  _prevState: LeadState,
  formData: FormData,
): Promise<LeadState> {
  const nome = str(formData.get("nome"));
  const email = str(formData.get("email"));
  const tipoRaw = str(formData.get("tipo"));
  const crmv = str(formData.get("crmv"));
  const whatsapp = str(formData.get("whatsapp"));

  const errors: Partial<Record<LeadFieldName, string>> = {};
  const tipo: UserKind | "" =
    tipoRaw === "profissional" || tipoRaw === "estudante" ? tipoRaw : "";

  if (nome.length < 2) errors.nome = "Informe seu nome completo.";
  if (!EMAIL_RE.test(email)) errors.email = "Informe um e-mail válido.";
  if (!tipo) errors.tipo = "Selecione o tipo de usuário.";
  if (whatsapp.replace(/\D/g, "").length < 10)
    errors.whatsapp = "Informe um WhatsApp com DDD.";
  if (tipo === "profissional" && !CRMV_RE.test(crmv))
    errors.crmv = "Informe o CRMV (ex.: SP 45231).";

  if (Object.keys(errors).length > 0) {
    return {
      status: "error",
      message: "Revise os campos destacados.",
      errors,
    };
  }

  // TODO(integração): persistir/encaminhar o lead (e-mail, CRM ou banco).
  // Nesta entrega o lead é apenas validado e confirmado ao usuário.

  return {
    status: "success",
    message: "Tudo certo! Você entrou na lista de espera do Vetinfo.",
  };
}
