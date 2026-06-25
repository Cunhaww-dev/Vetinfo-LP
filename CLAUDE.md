# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Structure
- All application code lives under `src/`. Routes/pages, layouts and server actions are in `src/app/` (App Router); reusable components in `src/components/`, split into `layout/`, `sections/`, `ui/`. Do not place components under `src/app/`.
- Import alias: `@/*` → `src/*` (e.g. `@/components/ui/Button`, `@/app/actions`).

## Styling
- Tailwind v4. Design tokens live in `src/app/globals.css` under `@theme` (e.g. `--color-primary-500`). Use token classes (`bg-primary-500`, `text-grey-700`) — do not hardcode hex values and there is no `tailwind.config.js`.

## Copy
- User-facing copy is in Brazilian Portuguese (pt-BR).
