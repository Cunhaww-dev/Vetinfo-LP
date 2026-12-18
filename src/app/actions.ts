"use server";

import { escapeHtml, sendEmail } from "@/lib/email";
import { SITE_URL } from "@/lib/site";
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

// "LUCAS" ou "lucas" vira "Lucas" na saudação
const capitalize = (word: string) =>
  word.charAt(0).toLocaleUpperCase("pt-BR") +
  word.slice(1).toLocaleLowerCase("pt-BR");

function confirmationEmail(lead: Lead) {
  const firstName = capitalize(lead.nome.split(/\s+/)[0]);
  const contact = "contato@vetinfo.com.br";
  const text = [
    `Oi, ${firstName}!`,
    "",
    "Você entrou na lista de espera do VetInfo. Quando o sistema abrir, você recebe o convite neste e-mail, antes de todo mundo.",
    "",
    `Tem alguma dúvida? Escreva para ${contact}.`,
    "",
    "Equipe VetInfo",
    SITE_URL,
  ].join("\n");
  return {
    to: lead.email,
    replyTo: contact,
    subject: "Você está na lista de espera do VetInfo",
    text,
    html: `<div style="margin:0;padding:24px 12px;background:#f4f6f8">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;margin:0 auto;background:#ffffff;border-radius:16px;overflow:hidden;font-family:Arial,Helvetica,sans-serif;color:#1c252e">
<tr><td style="padding:28px 32px 8px">
<a href="${SITE_URL}"><img src="${SITE_URL}/email/logo.png" width="223" height="44" alt="VetInfo" style="display:block;border:0"></a>
</td></tr>
<tr><td style="padding:16px 32px 0;font-size:16px;line-height:1.6">
<p style="margin:0 0 12px;font-size:20px;font-weight:bold">Oi, ${escapeHtml(firstName)}!</p>
<p style="margin:0 0 20px">Você entrou na lista de espera do <strong style="color:#00a76f">VetInfo</strong>. Quando o sistema abrir, você recebe o convite neste e-mail, antes de todo mundo.</p>
</td></tr>
<tr><td style="padding:0 32px">
<img src="${SITE_URL}/email/sistema.jpg" width="496" alt="Tela inicial do VetInfo, com as vacinas para avisar e os pacientes do veterinário" style="display:block;width:100%;max-width:496px;height:auto;border:1px solid #e5e8eb;border-radius:12px">
</td></tr>
<tr><td style="padding:24px 32px 28px;font-size:14px;line-height:1.6;color:#637381">
<p style="margin:0 0 8px">Tem alguma dúvida? Escreva para <a href="mailto:${contact}" style="color:#00a76f;font-weight:bold">${contact}</a>.</p>
<p style="margin:0">Equipe VetInfo</p>
</td></tr>
</table>
<p style="max-width:560px;margin:16px auto 0;text-align:center;font-family:Arial,Helvetica,sans-serif;font-size:12px;color:#919eab">Você recebeu este e-mail porque entrou na lista de espera em vetinfo.com.br.</p>
</div>`,
  };
}
