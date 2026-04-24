# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## Artifacts

- **educacao-em-rede** (`artifacts/educacao-em-rede`, served at `/`) — Single-page institutional landing page for the "Educação em Rede" educational institute. React + Vite, presentational only (no backend). Uses brand palette (Primary Blue #2563EB, Secondary Green #22C55E, Accent Orange #F97316), Poppins headings + Inter body, framer-motion scroll reveals, shadcn/ui components, lucide-react icons. Sections: Header, Hero, Institutional, Programs, Events, Why Choose Us, Stats, Environment, Testimonials, Gallery, FAQ, Final CTA, Footer.
- **api-server** (`artifacts/api-server`, served at `/api`) — Express 5 API server (currently only health endpoint).
- **mockup-sandbox** (`artifacts/mockup-sandbox`) — Canvas mockup sandbox for design exploration.

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.
