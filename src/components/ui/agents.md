# UI Components — Guia de Criação

Padrões para criação de componentes na pasta `src/components/ui/`.

## Stack

- **tailwind-variants** (`tv`) para definir variantes e fazer merge de classes
- **CSS Variables** via `@theme` do Tailwind v4 para cores, espaçamentos e tokens
- **React** com `ComponentProps<"element">` para tipagem nativa

## Estrutura de um componente

```tsx
import type { ComponentProps } from "react";
import { tv, type VariantProps } from "tailwind-variants";

const component = tv({
  base: "...",
  variants: {
    variant: { ... },
    size: { ... },
  },
  defaultVariants: {
    variant: "...",
    size: "...",
  },
});

type ComponentVariants = VariantProps<typeof component>;

type ComponentProps = ComponentProps<"element"> & ComponentVariants;

export function Component({ variant, size, className, ...props }: ComponentProps) {
  return (
    <element
      className={component({ variant, size, className })}
      {...props}
    />
  );
}
```

## Regras

1. **Usar classes nativas do Tailwind** geradas pelo `@theme` do `globals.css`.
   As cores são definidas no bloco `@theme` e o Tailwind v4 gera automaticamente as utility classes.
   - Background: `bg-bg-page`, `bg-bg-surface`, `bg-bg-elevated`
   - Texto: `text-text-primary`, `text-text-secondary`, `text-text-tertiary`
   - Borda: `border-border`, `border-border-secondary`, `border-border-focus`
   - **Nunca usar** valores arbitrários com `var()` dentro de colchetes — sempre usar a classe nativa gerada pelo `@theme`.
   - **Exceção — classes canônicas do Tailwind**: quando um token do `@theme` mapeia diretamente para uma utility nativa do Tailwind (ex: `--color-white: #ffffff`), usar a classe canônica (`text-white`), **não** a forma arbitrária.

2. **Merge de classes externas com `twMerge`**: para componentes que usam `tv()`, passar `className` direto na chamada do `tv()`. Para componentes sem `tv()` (ou que montam classes manualmente), usar `twMerge` do `tailwind-merge` para unir classes base com `className` externo. **Nunca usar interpolação de string** (`\`\${base} \${className}\``) para unir classes.
   ```tsx
   // ✅ Correto — com tv()
   className={component({ variant, size, className })}

   // ✅ Correto — sem tv(), usando twMerge
   className={twMerge("flex items-center gap-2", className)}

   // ❌ Errado — interpolação de string
   className={`flex items-center gap-2 ${className}`}
   ```

3. **Variantes devem seguir o design do Pencil** (`devroast.pen`). Sempre consultar o arquivo `.pen` para validar cores, padding, font-size e font-weight.

4. **Tipagem**: usar `ComponentProps<"element">` do React para herdar atributos nativos do HTML element (já inclui `className`). Criar um type alias `ComponentVariants` separado para as variantes.

5. **Export nomeado**: usar `export function` (sem default export). Para componentes com composição, usar `export const Component = { Root, SubPart }`.

6. **Um componente por arquivo**: cada componente em seu próprio arquivo dentro de `src/components/ui/`.

8. **Composição para componentes com sub-partes**: componentes que possuem pedaços internos distintos (título, descrição, células, etc.) devem usar o pattern de composição com **dot notation** ao invés de múltiplas props de conteúdo. Usar primitivos existentes (como `<Badge>`) diretamente como filhos. Cada subcomponente é uma function interna no arquivo, exportada via objeto namespace.
   ```tsx
   // Subcomponentes internos
   function Root({ className, children, ...props }: ComponentProps<"div">) {
     return (
       <div className={twMerge("base-classes", className)} {...props}>
         {children}
       </div>
     );
   }

   function Title({ className, ...props }: ComponentProps<"span">) {
     return <span className={twMerge("title-classes", className)} {...props} />;
   }

   // Export dot notation
   export const MyCard = { Root, Title };

   // Uso:
   // <MyCard.Root>
   //   <Badge variant="critical">critical</Badge>
   //   <MyCard.Title>título aqui</MyCard.Title>
   // </MyCard.Root>
   ```

## Página de componentes

7. **Sempre adicionar exemplos na página de componentes**: ao criar ou atualizar um componente, adicionar exemplos de **todas as variantes** na página `src/app/components/page.tsx`. Seguir o padrão existente:
   - Cada componente tem uma `<section>` com `SectionTitle` como header
   - Variantes agrupadas em cards com `border border-border rounded-lg p-6 bg-bg-surface`
   - Label de grupo em `text-text-secondary text-xs font-medium uppercase tracking-wider mb-2`
   - Exemplos lado a lado em `flex flex-wrap items-center gap-4`

## Tokens de referência (@theme)

### Cores mais usadas
| Token (variável)             | Classe Tailwind          | Uso                          |
|------------------------------|--------------------------|------------------------------|
| `--color-bg-page`            | `bg-bg-page`             | Fundo da página              |
| `--color-bg-surface`         | `bg-bg-surface`          | Fundo de cards/surfaces      |
| `--color-bg-elevated`        | `bg-bg-elevated`         | Fundo elevado                |
| `--color-text-primary`       | `text-text-primary`      | Texto principal              |
| `--color-text-secondary`     | `text-text-secondary`    | Texto secundário             |
| `--color-text-tertiary`      | `text-text-tertiary`     | Texto terciário              |
| `--color-text-muted`         | `text-text-muted`        | Texto muted/desabilitado     |
| `--color-border`             | `border-border`          | Borda padrão                 |
| `--color-border-secondary`   | `border-border-secondary`| Borda sutil                  |
| `--color-border-focus`       | `border-border-focus`    | Cor primária de ação (verde) |

### Font
- Família: `font-mono` (JetBrains Mono)
- Pesos: `font-normal` (400), `font-medium` (500), `font-bold` (700)