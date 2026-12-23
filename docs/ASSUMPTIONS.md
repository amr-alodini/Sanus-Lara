# ASSUMPTIONS

Recorded decisions that are **not** settled by the specification. These are working assumptions only
and must not be treated as business requirements. Each one should be confirmed or overruled by the
real spec.

## Blockers

- **A-01 — The product specification has not been provided.** As of Phase 1, `BUILD_SPEC.md`
  contains only the Prompt 0 analysis instructions, not the Sanus Lara spec (no pages, roles,
  features, domain models, business rules, or service contracts). Phase 1 covers only stack
  scaffolding that is valid regardless of the spec's content. The placeholder folder structure is
  deliberately minimal and will be adjusted once the real spec defines the actual feature areas.
  - *2026-12-23 update:* the Prompt 0 analysis was requested again and `BUILD_SPEC.md` was
    re-read in full — still no spec content. Prompt 0 remains **blocked**; no application code
    beyond the Phase 1 scaffold has been written.

## Tooling / framework assumptions

- **A-02 — React 18 + Vite 6 + Tailwind 3 (classic config).** Chosen as stable, well-documented
  versions rather than the newest majors (React 19 / Tailwind 4). If the spec or user prefers the
  latest majors, this is a config-level swap.
- **A-03 — Path alias `@/*` → `src/*`** for imports, since no import convention was specified.
- **A-04 — ESLint (flat config) with TypeScript + React hooks/refresh rules** used to satisfy the
  `npm run lint` requirement; no linting style guide was specified.
- **A-05 — `.env.example` is committed and a real `.env` is created locally** from it. Per platform
  convention, `.env` values themselves are never referenced in code reviews or summaries.
- **A-06 — Persistence is in-memory or browser storage only.** The user explicitly requested a
  frontend-only project with no backend or database, so no database is introduced even though a
  hosted database is available on the platform. If the real spec later requires shared persistence,
  that will need an explicit change of direction from the user.

## Language / direction assumptions

- **A-07 — English UI, LTR default.** RTL-ready via `html[dir='rtl']` styles and logical layout
  patterns, but no second language, translation layer, or direction toggle is implemented until the
  spec confirms the interface language(s).
- **A-08 — Placeholder neutral color palette (teal "primary" ramp).** Chosen only so the shell is
  visually coherent; it is not a brand decision. Will be replaced once design direction is given.
