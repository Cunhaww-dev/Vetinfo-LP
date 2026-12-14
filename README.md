# VetInfo — Landing Page

Landing page de pré-lançamento do VetInfo, prontuário digital veterinário individual (para veterinários e estudantes de medicina veterinária). Captura leads para a lista de espera enquanto o backend do produto é desenvolvido.

Domínio: `www.vetinfo.com.br` (Cloudflare Workers, com OpenNext).

## Stack

- **Next.js 16** (App Router) + **React 19**
- **TypeScript** strict
- **Tailwind CSS v4** — tokens de design em `src/app/globals.css` (`@theme`), sem `tailwind.config.js`
- **framer-motion** para animações
- **lucide-react** para ícones

## Estrutura

```
src/
  app/
    layout.tsx    fonte, metadata, lang
    page.tsx      compõe as seções
    globals.css   tokens de design (@theme)
    actions.ts    Server Action de captura de lead
    robots.ts     robots.txt
    sitemap.ts    sitemap.xml
    opengraph-image.png  imagem de compartilhamento
  components/
    ui/           Button, Input, Field, Reveal, WaveDivider...
    layout/       Header, Footer, MobileMenu
    sections/     Hero, Tour, HowItWorks, Features, ForGuardians, Audience,
                  Pricing, Faq, LeadForm, Vision
  lib/
    emai## Capturas do sistema

As imagens em `public/screens/` são telas reais do sistema, com a conta de demonstração (dados fictícios). Para trocar, tire novas capturas em 1600x1000 (computador) ou 780x1688 (celular) e salve em WebP.

## Captura de lead

O formulário (`LeadForm` + `src/app/actions.ts`) valida os campos no servidor e:

1. Manda o lead por e-mail para `LEAD_TO_EMAIL` (padrão `contato@vetinfo.com.br`), com "responder para" no e-mail da pessoa
2. Manda um e-mail de confirmação para a pessoa

Se o primeiro envio falhar, a pessoa vê um erro e tenta de novo. Um campo escondido (honeypot) barra robôs simples.

Variáveis (no `wrangler.jsonc` e nos segredos do Cloudflare):

| Variável | Onde | Para quê |
| --- | --- | --- |
| `RESEND_API_KEY` | Segredo no Cloudflare | Chave do Resend. Sem ela, em produção o envio falha; no `npm run dev` o e-mail só aparece no terminal |
| `EMAIL_FROM` | `wrangler.jsonc` | Remetente (`VetInfo <nao-responda@vetinfo.com.br>`) |
| `LEAD_TO_EMAIL` | `wrangler.jsonc` | Caixa que recebe os leads |

Nunca coloque a `RESEND_API_KEY` no repositório nem em `.dev.vars` sem necessidade: com ela, o ambiente local manda e-mail de verdade.

## Preços

Ficam em `src/lib/pricing.ts`. Com `LAUNCH_PRICE = null`, a seção de planos mostra só o preço cheio e a promessa de desconto. Quando o preço de lançamento for decidido, é só trocar o valor: o preço cheio aparece riscado.

## SEO

- `metadataBase`, link canônico, Open Graph e Twitter card em `src/app/layout.tsx`
- `robots.txt`, `sitemap.xml` e `opengraph-image.png` em `src/app/`
- Dados estruturados (schema.org) em `src/components/layout/StructuredData.tsx`

Depois do deploy, envie `https://www.vetinfo.com.br/sitemap.xml` no Google Search Console.

## Deploy (Cloudflare Workers)

O site roda como um Worker no plano grátis do Cloudflare, com o adaptador [OpenNext](https://opennext.js.org/cloudflare). O cache no R2 e o otimizador de imagens do Cloudflare ficam desligados para não ter custo.

- Build e deploy: `npm run deploy` (pede login no Cloudflare com `npx wrangler login`)
- Ou pelo painel: Workers e Pages, conectar o repositório, com o comando de build `npx opennextjs-cloudflare build` e o de deploy `npx opennextjs-cloudflare deploy`
- O segredo: `npx wrangler secret put RESEND_API_KEY`
- Analytics: Cloudflare Web Analytics, ligado pelo painel (sem cookies)
