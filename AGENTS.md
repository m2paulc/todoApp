# Agent Guidelines for todoApp

## Build/Test/Lint Commands

- `pnpm dev` - Start dev server
- `pnpm build` - Build for production
- `pnpm preview` - Preview production build
- `pnpm check` - Type-check with svelte-check
- `pnpm lint` - Run Prettier and ESLint
- `pnpm format` - Format all files with Prettier

## Code Style

- **Formatting**: Tabs for indentation, single quotes, no trailing commas, 100 char line width
- **TypeScript**: Strict mode enabled. Use explicit types for props, functions, and state
- **Imports**: Group by: external packages, Svelte imports, local components/types. Use `type` imports for types
- **Naming**: camelCase for functions/variables, PascalCase for components/types, kebab-case for files
- **Svelte 5**: Use runes (`$state`, `$derived`, `$props`) not legacy reactivity. Use `{#snippet}` for reusable markup
- **Props**: Destructure with types: `let { prop }: { prop: Type } = $props()`
- **Components**: Use `.svelte` extension, scoped styles in `<style>`, TypeScript in `<script lang="ts">`
- **Error Handling**: Handle edge cases (empty arrays, missing data). Use guard clauses
- **State**: Use `$state` for mutable, `$derived` for computed values
- **Functions**: Keep focused and single-purpose. Prefer arrow functions for callbacks
