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
- **AI**: OpenAI `gpt-4o-mini` via Replit AI Integrations (no user API key needed)

## Artifacts

### MindMend – Mental Health Support (`artifacts/mindmend`)
- **Preview path**: `/`
- **Type**: react-vite (frontend)
- **Pages**:
  - `/` — Home hero with animated mascot, feature cards, CBT/DBT info
  - `/mood` — Mood selector with 6 moods (Happy, Sad, Overwhelmed, Anxious, Angry, Numb)
  - `/flow` — Real-time AI chat with SERENITY (CBT/DBT: Opening → Exploring → Reflecting → Growing → Closing)
  - `/toolkit` — Self-help tools: breathing circle, 5-4-3-2-1 grounding, affirmations, journal prompts
  - `/crisis-safe` — Crisis support with Indian helplines (iCall, Vandrevala, NIMHANS) and de-escalation
  - `/about` — Platform description, CBT/DBT approach, hackathon info
- **Key features**:
  - Animated SVG mascot reacting to mood (6 expression states)
  - Real SERENITY AI companion (streaming SSE via `gpt-4o-mini`)
  - Mood-adaptive CBT/DBT conversation stages
  - Local storage for last mood persistence
  - Fully responsive, mobile-friendly
  - Pastel design system (violet, mint, pink, yellow)
  - Animated breathing circle, grounding exercise tracker

### API Server (`artifacts/api-server`)
- **Preview path**: `/api`
- **Type**: Express 5 backend
- **Routes**:
  - `POST /api/openai/conversations` — Create a new SERENITY conversation
  - `GET /api/openai/conversations/:id` — Get conversation + message history
  - `DELETE /api/openai/conversations/:id` — Delete a conversation
  - `GET /api/openai/conversations/:id/messages` — List messages
  - `POST /api/openai/conversations/:id/messages` — Stream SERENITY's reply (SSE)
- **AI**: Uses `@workspace/integrations-openai-ai-server` (Replit OpenAI integration, billed to Replit credits)
- **DB tables**: `conversations`, `messages` (PostgreSQL via Drizzle)

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally
- `pnpm --filter @workspace/mindmend run dev` — run MindMend frontend locally

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.
