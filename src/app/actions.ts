"use server";

import { escapeHtml, sendEmail } from "@/lib/email";

export type UserKind = "profissional" | "estudante" | "tutor";

const KIND_LABEL: Record<UserKind, string> = {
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
  const mensagem = str(formData.get("mensagem")).slice(0, 2000);

  // Campo escondido (honeypot): gente não vê, robô preenche.
  if (str(formData.get("empresa"))) {
    return { status: "success", message: SUCCESS_MESSAGE };
  }

  const errors: Partial<Record<LeadFieldName, string>> = {};
  const tipo: UserKind | "" =
    tipoRaw in KIND_LABEL ? (tipoRaw as UserKind) : "";

  if (nome.length < 2 || nome.length > 120) errors.nome = "Informe seu nome completo.";
  if (!EMAIL_RE.test(email) || email.length > 200) errors.email = "Informe um e-mail válido.";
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

  const lead: Lead = { nome, email, tipo: tipo as UserKind, crmv, whatsapp, mensagem };

  // O lead vai para a caixa do VetInfo. Se falhar, a pessoa tenta de novo.
  const delivered = await sendEmail(leadEmail(lead));
  if (!delivered) {
    return {
      status: "error",
      message:
        "Não conseguimos enviar agora. Tente de novo em alguns minutos.",
    };
  }

  // A confirmação para a pessoa não bloqueia o sucesso.
  await sendEmail(confirmationEmail(lead));

  return { status: "success", message: SUCCESS_MESSAGE };
}

const SUCCESS_MESSAGE =
  "Tudo certo! Você entrou na lista de espera do VetInfo. Enviamos uma confirmação para o seu e-mail.";

interface Lead {
  nome: string;
  email: string;
  tipo: UserKind;
  crmv: string;
  whatsapp: string;
  mensagem: string;
}

function leadEmail(lead: Lead) {
  const rows: [string, string][] = [
    ["Nome", lead.nome],
    ["E-mail", lead.email],
    ["Tipo", KIND_LABEL[lead.tipo]],
    ["CRMV", lead.crmv || "-"],
    ["WhatsApp", lead.whatsapp],
    ["Mensagem", lead.mensagem || "-"],
  ];
  return {
    to: process.env.LEAD_TO_EMAIL ?? "contato@vetinfo.com.br",
    replyTo: lead.email,
    subject: `Novo lead: ${lead.nome} (${KIND_LABEL[lead.tipo]})`,
    text: rows.map(([k, v]) => `${k}: ${v}`).join("\n"),
    html: `<table cellpadding="6">${rows
      .map(
        ([k, v]) =>
          `<tr><td><strong>${k}</strong></td><td>${escapeHtml(v)}</td></tr>`,
      )
      .join("")}</table>`,
  };
}

function confirmationEmail(lead: Lead) {
  const firstName = lead.nome.split(/\s+/)[0];
  const text = [
    `Oi, ${firstName}!`,
    "",
    "Você entrou na lista de espera do VetInfo. Quando o sistema abrir, você recebe o convite neste e-mail, antes de todo mundo.",
    "",
    "Se tiver alguma dúvida, é só responder este e-mail.",
    "",
    "Equipe VetInfo",
  ].join("\n");
  return {
    to: lead.email,
    replyTo: process.env.LEAD_TO_EMAIL ?? "contato@vetinfo.com.br",
    subject: "Você está na lista de espera do VetInfo",
    text,
    html: `<div style="font-family:Arial,sans-serif;font-size:15px;line-height:1.6;color:#1c252e">
<p>Oi, ${escapeHtml(firstName)}!</p>
<p>Você entrou na lista de espera do <strong style="color:#00a76f">VetInfo</strong>. Quando o sistema abrir, você recebe o convite neste e-mail, antes de todo mundo.</p>
<p>Se tiver alguma dúvida, é só responder este e-mail.</p>
<p>Equipe VetInfo</p>
</div>`,
  };
}
