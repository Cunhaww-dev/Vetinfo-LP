"use server";

import { escapeHtml, sendEmail } from "@/lib/email";
import {
  KIND_LABEL,
  formatCrmv,
  formatPhone,
  validateLead,
  type LeadState,
  type UserKind,
} from "@/lib/lead";

const str = (value: FormDataEntryValue | null): string =>
  typeof value === "string" ? value.trim() : "";

export async function submitLead(
  _prevState: LeadState,
  formData: FormData,
): Promise<LeadState> {
  const values = {
    nome: str(formData.get("nome")).replace(/\s+/g, " "),
    email: str(formData.get("email")).toLowerCase(),
    tipo: str(formData.get("tipo")),
    crmv: str(formData.get("crmv")),
    whatsapp: str(formData.get("whatsapp")),
    mensagem: str(formData.get("mensagem")),
  };

  // Campo escondido (honeypot): gente não vê, robô preenche.
  if (str(formData.get("empresa"))) {
    return { status: "success", message: SUCCESS_MESSAGE };
  }

  const errors = validateLead(values);
  if (Object.keys(errors).length > 0) {
    return {
      status: "error",
      message: "Confira os campos marcados.",
      errors,
    };
  }

  const tipo = values.tipo as UserKind;
  const { nome, email, mensagem } = values;
  const whatsapp = formatPhone(values.whatsapp);
  // O tutor não tem CRMV: ignora o que vier no campo
  const crmv = tipo === "tutor" ? "" : formatCrmv(values.crmv);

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
