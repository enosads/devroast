# CLAUDE.md — DevRoast

Project context for AI-assisted development.

## Project Overview

**DevRoast** ("Roast my code") is a Next.js web application built during Rocketseat's NLW (Next Level Week). It features a dark, terminal-inspired design system with a developer/code aesthetic.

## Tech Stack

- **Framework**: Next.js 16 with React 19
- **Language**: TypeScript (strict mode)
- **Styling**: Tailwind CSS v4 via PostCSS + `tailwind-variants` + `tailwind-merge`
- **Linting/Formatting**: Biome (replaces ESLint + Prettier)
- **React Compiler**: Enabled in `next.config.ts`

## Commands

```bash
npm run dev       # Start dev server (port 3000)
npm run build     # Production build
npm run start     # Run production server
npm run lint      # Biome check (linting)
npm run format    # Biome format (auto-fix)
```

## Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout (metadata, fonts)
│   ├── page.tsx            # Home page
│   └── globals.css         # Design tokens & global styles
└── components/
    └── ui/
        ├── button.tsx      # Button component (primary/secondary/link variants)
        └── agents.md       # Component creation guidelines
```

## Key Conventions

### Component Creation

All UI components live in `src/components/ui/` — one component per file, named exports only. See `src/components/ui/agents.md` for the full guide. In summary:

- Use `tailwind-variants` (`tv`) for variant definitions
- Use `tailwind-merge` (`twMerge`) for external `className` override
- Type with `ComponentProps<"element">` from React for native HTML attributes
- Create a separate `ComponentVariants` type alias from `VariantProps`

### Styling

- **Design tokens**: All colors, spacing, radii, and fonts are CSS variables defined in `globals.css`. Always use `var(--token)` rather than hardcoded values.
- **Exception**: When a CSS variable maps directly to a native Tailwind utility (e.g., `--color-white: #ffffff`), use the canonical class (`text-white`) to avoid lint warnings.
- **Theme**: Dark-first design with black/gray backgrounds, orange accent (`#ff8400`), green focus color (`#10b981`), and JetBrains Mono as the primary font.

### Path Aliases

- `@/*` maps to `./src/*` (configured in `tsconfig.json`)

### Code Quality

- Biome handles both linting and formatting (2-space indent)
- Biome enforces React and Next.js specific rules
- Import organization is enabled via Biome
