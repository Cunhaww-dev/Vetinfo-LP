// Preços mostrados na landing. Fonte: nota "Plano grátis e preço" no vault.
// 14/12/2026: o Lucas decidiu R$ 19,99 no lançamento, sem desconto.
export const PRO_PRICE = 19.99;

export const FREE_LIMITS = { guardians: 2, patientsPerGuardian: 2 };

export const formatBRL = (value: number) =>
  value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
