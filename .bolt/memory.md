# Project memory

## Product intent & audience

- Project: **Sanus Lara** — a clinic web application, frontend-only MVP. Full spec expected in `BUILD_SPEC.md`; not yet provided, so scope (pages, roles, features) is unknown.
- No product spec exists yet; will be seeded once the user supplies the real specification.

## Brand personality & voice

- TBD — depends on spec and any design direction provided.

## Visual design & UX direction

- TBD — no design guidance given yet. Likely shaped by a clinic/healthcare context once spec arrives.

## Decisions, constraints & rationale

- **Locked stack (per user, Prompt 0):** React + Vite + TypeScript, Tailwind CSS, React Router DOM, TanStack Query, React Hook Form + Zod, Lucide React, date-fns.
- **Hard restrictions (per user):**
  - Frontend-only: no backend, no database. Demo data persists in memory or browser storage.
  - No Next.js.
  - No real SMS/OTP delivery, no real payment processing — mock flows only, if the spec defines them.
  - No real patient or medical data (mock/fictional data only).
  - No Admin or Clinic Admin role.
- **Process constraints (per user):** free-plan efficiency — small controlled tasks, avoid repeated whole-project analysis, no large code dumps before phase approval, reuse existing files/components.
- **Workflow agreed:** Prompt 0 = analysis + phase plan only, recorded in `docs/ASSUMPTIONS.md`; no application code until user approves. Ambiguities must be recorded as assumptions, never silently promoted to requirements.
- No features, roles, payment methods, or business rules beyond the spec may be added.
- No explicit global instructions in `.bolt/prompt`; the above constraints come from the Prompt 0 message and remain in force unless the user revises them.

## Open questions & assumptions

- **Blocker:** `BUILD_SPEC.md` as provided contained only the Prompt 0 instructions, not the actual product spec. Waiting on the user to paste or replace the real specification before planning.
- Pending spec details worth clarifying: end users (patients vs. clinic staff), appointment/booking flow, screen behavior of mock OTP and mock payment steps, supported interface language(s).
- Assumption: since frontend-only, demo persistence uses memory/localStorage unless spec dictates otherwise.