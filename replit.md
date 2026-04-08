# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Contains the MindMend mental health platform.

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
- **Frontend**: React + Vite + Tailwind CSS + shadcn/ui

## Artifacts

### MindMend – Mental Health Support (`artifacts/mindmend`)
- **Preview path**: `/`
- **Type**: react-vite (frontend-only, no backend)
- **Pages**:
  - `/` — Home hero with mascot, feature cards, CBT/DBT info
  - `/mood` — Mood selector with 6 moods (Happy, Sad, Overwhelmed, Anxious, Angry, Numb)
  - `/flow` — Therapeutic chat flow (CBT-based: validation → grounding → reframing → mapping → closing)
  - `/toolkit` — Self-help tools: breathing, 5-4-3-2-1 grounding, affirmations, journal prompts
  - `/crisis-safe` — Crisis support with Indian helplines and de-escalation steps
  - `/about` — Platform description, CBT/DBT approach, hackathon info
- **Key features**:
  - Animated SVG mascot reacting to mood
  - Mood-adaptive CBT/DBT conversation flows
  - Local storage for last mood persistence
  - Fully responsive, mobile-friendly
  - Pastel design system (violet, mint, pink, yellow)
  - Animated breathing circle, grounding exercise tracker

### API Server (`artifacts/api-server`)
- Express 5 backend (currently minimal, serves health endpoint)

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally
- `pnpm --filter @workspace/mindmend run dev` — run MindMend frontend locally

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.
