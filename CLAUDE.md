# CLAUDE.md

@AGENTS.md

## Working in this repository with Claude Code

- Node 22 (`.nvmrc`) and pnpm >= 10. Install with `pnpm install`.
- Local run: `cp .env.example .env.local`, `cp openmaic.example.yml openmaic.yml`, `pnpm db:up`, then `pnpm dev` (http://localhost:3000).
- Tests: `pnpm test <path>` for a focused run; lint with `pnpm lint`, types with `pnpm exec tsc --noEmit`.
- Model configuration lives in `openmaic.yml` (providers, slots); keys stay in `.env.local` and are referenced as `${VAR}`. Never commit either file or a literal key.
- Claude models: catalogue entries in `lib/ai/providers.ts` (`anthropic`), thinking/effort capabilities in `lib/ai/model-metadata.ts`. Claude Opus 5.5, Sonnet 5.5 and Fable 5.x reject `budget_tokens` and disabled thinking: control depth with effort.
- Contribution workflow and PR rules: [CONTRIBUTING.md](CONTRIBUTING.md).
