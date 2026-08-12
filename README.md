# VetInfo — Landing Page

Landing page de pré-lançamento do VetInfo, prontuário digital veterinário individual (para veterinários e estudantes de medicina veterinária). Captura leads para a lista de espera enquanto o backend do produto é desenvolvido.

Domínio: `vetinfo.com.br` (deploy na Vercel).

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
  components/
    ui/           Button, Input, Field, Reveal, WaveDivider...
    layout/       Header, Footer, MobileMenu
    sections/     Hero, HowItWorks, Features, Audience, Faq, LeadForm, Vision
```

Alias de import: `@/*` → `src/*`. Convenções detalhadas em `CLAUDE.md`.

## Rodando localmente

```bash
npm install
npm run dev
```

Abrir [http://localhost:3000](http://localhost:3000).

## Captura de lead

O formulário (`LeadForm` + `src/app/actions.ts`) valida os campos no servidor (nome, e-mail, tipo de usuário, CRMV quando profissional, WhatsApp) e mostra tela de sucesso.

**Pendente:** o lead não é persistido nem enviado para lugar nenhum ainda — é só validado e descartado. Falta:

- [ ] Envio real do lead por e-mail (ou integração com CRM/planilha/banco)
- [ ] Analytics (nenhuma ferramenta de analytics está instalada no projeto ainda)

## Deploy

Vercel, apontando para `vetinfo.com.br`.
