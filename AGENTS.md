# AGENTS.md — DevRoast

Guia global para agentes de IA trabalhando neste projeto.

## Visao geral

DevRoast e uma aplicacao web onde usuarios colam codigo e recebem um "roast" (analise critica com humor). Design dark, estetica de terminal, fonte monospace.

## Stack

- Next.js 16, React 19, TypeScript strict
- Tailwind CSS v4 + `tailwind-variants` + `tailwind-merge`
- Biome (lint + format)
- `shiki` (syntax highlighting server-side)
- `@base-ui/react` (primitivos headless)

## Comandos

```bash
npm run dev       # Dev server
npm run build     # Build producao
npm run lint      # Biome check
npm run format    # Biome format
```

## Estrutura

```
src/
├── app/
│   ├── layout.tsx              # Layout raiz (Navbar + fonts)
│   ├── page.tsx                # Homepage
│   ├── home-actions.tsx        # Editor + actions (client)
│   ├── globals.css             # Design tokens
│   └── components/page.tsx     # Showcase de componentes
├── components/
│   ├── navbar.tsx              # Navbar global
│   ├── code-editor.tsx         # Editor de codigo (client)
│   └── ui/                     # Componentes UI reutilizaveis
│       └── AGENTS.md           # Guia de criacao de componentes UI
```

## Padroes globais

### Estilizacao

- Tokens de cor/spacing definidos em `globals.css` via `@theme`
- Usar classes nativas do Tailwind geradas pelo `@theme` (ex: `bg-bg-page`, `text-text-primary`)
- Nunca hardcodar cores — sempre usar tokens
- `twMerge` para merge de classes externas, nunca interpolacao de string
- `tailwind-variants` (`tv`) para variantes

### Componentes

- UI reutilizaveis em `src/components/ui/` (ver `AGENTS.md` local para detalhes)
- Composicao com dot notation para componentes com sub-partes (`Component.Root`, `.Title`, etc.)
- Componentes de pagina/feature em `src/components/`
- Client components apenas quando necessario (interatividade), com `"use client"`
- Server components por padrao (especialmente com Shiki)
- Named exports, um componente por arquivo
- Sempre adicionar exemplos em `/components` ao criar um componente UI

### Codigo

- Path alias: `@/*` → `./src/*`
- Biome: 2-space indent, import organization automatica
- TypeScript strict, sem `any` explicito
