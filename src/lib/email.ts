// Envio de e-mail pela API do Resend (mesmo serviço do sistema).
// Sem RESEND_API_KEY, o e-mail só aparece no terminal: assim o
// desenvolvimento local e os testes nunca mandam e-mail de verdade.

export interface Email {
  to: string;
  subject: string;
  html: string;
  text: string;
  replyTo?: string;
}

export const escapeHtml = (value: string) =>
  value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

export async function sendEmail(email: Email): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.EMAIL_FROM;

  if (!apiKey) {
    if (process.env.NODE_ENV === 'production') {
      console.error('[email] RESEND_API_KEY ausente, e-mail não enviado');
      return false;
    }
    console.info(`[email] para ${email.to}: ${email.subject}\n${email.text}`);
    return true;
  }
  if (!from) {
    console.error('[email] EMAIL_FROM ausente, e-mail não enviado');
    return false;
  }

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from,
        to: [email.to],
        subject: email.subject,
        html: email.html,
        text: email.text,
        ...(email.replyTo ? { reply_to: email.replyTo } : {}),
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!response.ok) {
      console.error(`[email] Resend respondeu ${response.status}`);
      return false;
    }
    return true;
  } catch (error) {
    console.error('[email] falha ao enviar', error);
    return false;
  }
}
