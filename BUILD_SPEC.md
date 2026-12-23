# PROMPT 0 — Project Analysis & Execution Plan

Act as a Principal Frontend Architect and Senior React Engineer.

I have provided `BUILD_SPEC.md`, which contains the complete specification for **Sanus Lara**.

Your first task is to analyze the specification and prepare an implementation plan. Do not start coding yet.

Requirements:

1. Read `BUILD_SPEC.md` completely. Do not rely on its title or partial excerpts.
2. Identify the required pages, user roles, features, domain models, business rules, service contracts, and technical constraints.
3. Break the implementation into small, ordered phases.
4. Identify dependencies between phases.
5. Identify ambiguities or decisions that are not explicitly settled in the specification. Record them in `docs/ASSUMPTIONS.md` as assumptions; do not silently turn them into business requirements.
6. Do not add features, roles, payment methods, backend services, or business rules that are not approved in the specification.
7. Keep the project frontend-only.

Locked stack:
- React + Vite + TypeScript
- Tailwind CSS
- React Router DOM
- TanStack Query
- React Hook Form + Zod
- Lucide React
- date-fns

Important restrictions:
- Do not use Next.js.
- Do not create a backend or database.
- Do not implement real SMS or OTP delivery.
- Do not implement real payment processing.
- Do not use real patient or medical data.
- Do not introduce an Admin or Clinic Admin role.

Free-plan efficiency:
- Work in small, controlled tasks.
- Avoid repeatedly analyzing the entire project.
- Do not generate large amounts of code before the relevant phase is approved.
- Reuse existing files and components instead of recreating them.

Your response must contain:
1. Your understanding of the project.
2. The proposed phase-by-phase implementation plan.
3. The expected files or modules for each phase.
4. Risks, dependencies, and unresolved assumptions.
5. A verification checklist for each phase.

Do not create or modify application code yet. Wait for my approval before implementation.
