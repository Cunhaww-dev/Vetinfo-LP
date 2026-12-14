// Preços mostrados na landing. Fonte: nota "Plano grátis e preço" no vault.
// LAUNCH_PRICE fica null até o valor de lançamento ser decidido: com null,
// a seção de planos mostra só o preço cheio e a promessa do desconto.
export const PRO_PRICE = 19.99;
export const LAUNCH_PRICE: number | null = null;

export const FREE_LIMITS = { guardians: 2, patientsPerGuardian: 2 };

export const formatBRL = (value: number) =>
  value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
