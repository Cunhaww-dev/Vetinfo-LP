# VetInfo — Landing Page

Landing page de pré-lançamento do VetInfo, prontuário digital veterinário individual (para veterinários e estudantes de medicina veterinária). Captura leads para a lista de espera enquanto o backend do produto é desenvolvido.

Domínio: `www.vetinfo.com.br` (Cloudflare Workers, com OpenNext).

## Stack

- **Next.js 16** (App Router) + **React 19**
- **TypeScript** strict
- **Tailwind CSS v4** — tokens de design em `src/app/globals.css` (`@theme`), sem `tailwind.config.js`
- **framer-motion** para as entradas das seções, os mascotes, o menu e as dúvidas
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
    favicon.ico, icon.png, apple-icon.png  ícones, feitos com a marca oficial
  components/
    ui/           Button, Input, Field, BrowserFrame, PhoneFrame, Pet,
                  PawPattern, WaveDivider, Reveal...
    layout/       Header, Footer, MobileMenu
    sections/     Hero, PatientRecord, Tour, Features, ForGuardians,
                  Audience, Pricing, Faq, LeadForm
  lib/
    email.ts      envio pelo Resend
    lead.ts       tipos e regras de validação do formulário
    pricing.ts    preços e limites dos planos
    site.ts       URL do site
public/
  brand/          marca (pata e coração) e nome oficiais, os mesmos do sistema
  pets/           mascotes 3D e a foto do Thor
  screens/        capturas do sistema
```

## Visual

Redesenhado em 15/12/2026, mantendo a identidade do VetInfo:

- Topo verde (`primary-600` a `primary-800`) com a textura de patinhas (`PawPattern`) e uma onda (`WaveDivider`) na cor da seção seguinte. A mesma textura aparece, mais clara, nas Dúvidas e no formulário
- Os mascotes 3D (`Pet`, imagens em `public/pets/`): o cachorro sentado na ficha do topo, o gato nas Dúvidas e o passarinho em cima do formulário. Eles pulam para dentro da tela e balançam quando o mouse passa
- A ficha do Thor no topo (`PatientRecord`), em HTML, montada linha por linha. A foto do Thor (um Labrador caramelo) e a das capturas vêm do Pexels (foto 27664064, licença livre). Na captura da ficha, a pelagem foi trocada para "Caramelo", para bater com a foto
- Seções e listas aparecem ao rolar (`Reveal`, com framer-motion). Tudo respeita quem pediu menos movimento no sistema
- Uma fonte só, a Public Sans, a mesma do sistema. Foco do teclado com contorno verde sólido (branco nas faixas escuras, classe `on-dark`) e link "Pular para o conteúdo"

## Capturas do sistema

As imagens em `public/screens/` são telas reais do sistema, com a conta de demonstração (dados fictícios). Para trocar, tire novas capturas em 1600x1000 (computador) ou 780x1688 (celular) e salve em WebP.

## Captura de lead

O formulário (`LeadForm` + `src/app/actions.ts`) valida os campos com as mesmas regras (`validateLead` em `src/lib/lead.ts`) no navegador e no servidor:

- Nome e sobrenome, só com letras
- E-mail com formato válido
- WhatsApp com DDD que existe; celular com 11 números começa com 9. A máscara monta `(11) 98765-4321`
- CRMV com UF de verdade e número (`SP 45231`): obrigatório para o veterinário, opcional para o estudante, escondido para o tutor
- Mensagem com até 1000 caracteres

O campo mostra o erro quando a pessoa sai dele. No envio com erro, o foco vai para o primeiro campo errado. Sem JavaScript, o servidor valida e devolve os mesmos erros. Com tudo certo, o servidor:

1. Manda o lead por e-mail para `LEAD_TO_EMAIL` (padrão `contato@vetinfo.com.br`), com "responder para" no e-mail da pessoa
2. Manda um e-mail de confirmação para a pessoa, com a logo e uma tela do sistema (`public/email/`). As dúvidas vão para o `contato@`, porque o remetente é `nao-responda@`

Se o primeiro envio falhar, a pessoa vê um erro e tenta de novo. Um campo escondido (honeypot) barra robôs simples.

Variáveis (no `wrangler.jsonc` e nos segredos do Cloudflare):

| Variável | Onde | Para quê |
| --- | --- | --- |
| `RESEND_API_KEY` | Segredo no Cloudflare | Chave do Resend. Sem ela, em produção o envio falha; no `npm run dev` o e-mail só aparece no terminal |
| `EMAIL_FROM` | `wrangler.jsonc` | Remetente (`VetInfo <nao-responda@vetinfo.com.br>`) |
| `LEAD_TO_EMAIL` | `wrangler.jsonc` | Caixa que recebe os leads |

Nunca coloque a `RESEND_API_KEY` no repositório nem em `.dev.vars` sem necessidade: com ela, o ambiente local manda e-mail de verdade.

## Preços

Ficam em `src/lib/pricing.ts`. O plano Pro custa R$ 19,99 por mês, sem desconto de lançamento (decisão de 14/12/2026).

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
- Prévias de branch e PR: o Cloudflare roda `npx wrangler preview`, que lê o bloco `previews` do `wrangler.jsonc`. Esse bloco não herda nada do topo, então as variáveis se repetem lá. A `RESEND_API_KEY` existe só em produção: na prévia, o formulário abre mas não envia e-mail
- Rate limit: uma regra no painel do Cloudflare bloqueia o IP que mandar mais de 3 POST para `/` em 10 segundos (o formulário envia por POST para a própria página)
- Analytics: Cloudflare Web Analytics, ligado pelo painel (sem cookies)
