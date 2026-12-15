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

// ── Validação ──────────────────────────────────────────────────────────────
// As mesmas regras rodam no navegador (resposta na hora) e no servidor (a
// fonte da verdade: quem pula o JavaScript cai aqui).

export interface LeadValues {
  nome: string;
  email: string;
  whatsapp: string;
  tipo: string;
  crmv: string;
  mensagem: string;
}

export const LIMITS = { nome: 120, email: 200, mensagem: 1000 } as const;

// Letras (com acento), espaço, apóstrofo e hífen. Pelo menos nome e sobrenome.
const NAME_RE = /^[\p{L}][\p{L}'’ -]*$/u;
// Parte local e domínio com ponto, sem espaço e sem ".." em lugar nenhum.
const EMAIL_RE = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}$/;

// DDDs que existem no Brasil (Anatel)
const DDDS = new Set([
  11, 12, 13, 14, 15, 16, 17, 18, 19, 21, 22, 24, 27, 28, 31, 32, 33, 34, 35,
  37, 38, 41, 42, 43, 44, 45, 46, 47, 48, 49, 51, 53, 54, 55, 61, 62, 63, 64,
  65, 66, 67, 68, 69, 71, 73, 74, 75, 77, 79, 81, 82, 83, 84, 85, 86, 87, 88,
  89, 91, 92, 93, 94, 95, 96, 97, 98, 99,
]);

export const UFS = new Set([
  'AC', 'AL', 'AM', 'AP', 'BA', 'CE', 'DF', 'ES', 'GO', 'MA', 'MG', 'MS', 'MT',
  'PA', 'PB', 'PE', 'PI', 'PR', 'RJ', 'RN', 'RO', 'RR', 'RS', 'SC', 'SE', 'SP',
  'TO',
]);

// Só os dígitos do telefone, sem o +55 do começo
export const phoneDigits = (value: string): string => {
  const digits = value.replace(/\D/g, '');
  return digits.length > 11 && digits.startsWith('55') ? digits.slice(2) : digits;
};

// (11) 98765-4321 enquanto a pessoa digita
export const formatPhone = (value: string): string => {
  const d = phoneDigits(value).slice(0, 11);
  if (d.length <= 2) return d.length ? `(${d}` : '';
  const ddd = d.slice(0, 2);
  const rest = d.slice(2);
  const split = rest.length > 8 ? 5 : 4;
  if (rest.length <= split) return `(${ddd}) ${rest}`;
  return `(${ddd}) ${rest.slice(0, split)}-${rest.slice(split)}`;
};

// "sp45231" vira "SP 45231"
export const formatCrmv = (value: string): string => {
  const clean = value.toUpperCase().replace(/[^A-Z0-9]/g, '');
  const uf = clean.slice(0, 2).replace(/[^A-Z]/g, '');
  const number = clean.slice(uf.length).replace(/\D/g, '').slice(0, 6);
  return number ? `${uf} ${number}` : uf;
};

export function validateLead(
  values: LeadValues,
): Partial<Record<LeadFieldName, string>> {
  const errors: Partial<Record<LeadFieldName, string>> = {};
  const nome = values.nome.trim().replace(/\s+/g, ' ');
  const email = values.email.trim();
  const phone = phoneDigits(values.whatsapp);
  const crmv = values.crmv.trim().toUpperCase();

  if (!nome) errors.nome = 'Informe o seu nome.';
  else if (nome.length > LIMITS.nome)
    errors.nome = `Use no máximo ${LIMITS.nome} caracteres.`;
  else if (!NAME_RE.test(nome))
    errors.nome = 'Use só letras no nome.';
  else if (nome.split(' ').filter((part) => part.length >= 2).length < 2)
    errors.nome = 'Informe o nome e o sobrenome.';

  if (!email) errors.email = 'Informe o seu e-mail.';
  else if (email.length > LIMITS.email || !EMAIL_RE.test(email) || email.includes('..'))
    errors.email = 'Confira o e-mail. Exemplo: ana@email.com';

  if (!phone) errors.whatsapp = 'Informe o seu WhatsApp com DDD.';
  else if (phone.length < 10 || phone.length > 11)
    errors.whatsapp = 'Confira o número. Exemplo: (11) 98765-4321';
  else if (!DDDS.has(Number(phone.slice(0, 2))))
    errors.whatsapp = 'Esse DDD não existe. Confira os 2 primeiros números.';
  else if (phone.length === 11 && phone[2] !== '9')
    errors.whatsapp = 'Celular com 11 números começa com 9 depois do DDD.';

  if (!Object.hasOwn(KIND_LABEL, values.tipo)) errors.tipo = 'Escolha uma opção.';

  // CRMV: obrigatório para o veterinário; para o estudante, só se preencher.
  // O tutor não usa. Só o formato: o CFMV não tem API pública para consultar.
  const crmvMatch = /^([A-Z]{2})[\s-]?(\d{1,6})$/.exec(crmv);
  if (values.tipo === 'profissional' || (values.tipo === 'estudante' && crmv)) {
    if (!crmv) errors.crmv = 'Informe o CRMV. Exemplo: SP 45231';
    else if (!crmvMatch) errors.crmv = 'Use a UF e o número. Exemplo: SP 45231';
    else if (!UFS.has(crmvMatch[1])) errors.crmv = `${crmvMatch[1]} não é uma UF.`;
  }

  if (values.mensagem.trim().length > LIMITS.mensagem)
    errors.mensagem = `Use no máximo ${LIMITS.mensagem} caracteres.`;

  return errors;
}
