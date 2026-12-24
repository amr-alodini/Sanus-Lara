# ASSUMPTIONS

Recorded decisions that are **not** settled by the specification. These are working assumptions only
and must not be treated as business requirements. Each one should be confirmed or overruled.

## Status

- **A-01 — RESOLVED.** The Sanus Lara specification was provided in full on 2026-12-23 (multi-clinic
  appointment booking platform, frontend-only, mock services). Phase 1 scaffolding was built before
  the spec arrived and is compatible with it. The SPA fallback and frontend environment example are
  included; the typecheck script uses the project's TypeScript build configuration (`tsc -b`).

## Spec open questions (transcribed from BUILD_SPEC §8 — keep configurable, do not hardcode)

### A. Booking and authentication
- A-02: Exact OTP expiration time and max verification attempts are not established.
- A-03: Precise returning-patient access mechanism for bookings and medical records needs confirmation.
- A-04: Whether patients can update personal information through the platform needs confirmation.

### B. Appointment policies
- A-05: Exact cancellation deadline and restrictions are not fully specified.
- A-06: Whether the 24-hour reschedule rule is measured against the clinic's local time must be confirmed.
- A-07: Behavior after a rejected reschedule request needs confirmation.
- A-08: Handling of expired `pending` appointments needs confirmation.
- A-09: Exact appointment confirmation policy needs confirmation.

### C. Scheduling
- A-10: Slot duration and buffer time not finalized.
- A-11: Working hours, breaks, holidays, exceptional closures need confirmation.
- A-12: Whether doctors can edit their own schedules needs confirmation.
- A-13: Simultaneous booking attempts must eventually be enforced by the backend (mock only here).

### D. Clinic operations
- A-14: No Clinic Admin role approved; Employee is the single staff account type (no Receptionist/Finance split).
- A-15: Employee permission granularity needs confirmation.
- A-16: Platform-wide administration is out of scope.

### E. Payments
- A-17: Currency and payment calculation rules need confirmation.
- A-18: Partial payments — unspecified.
- A-19: Payment reversal/correction — unspecified. No refunds or gateways without approval.

### F. Medical records
- A-20: Allowed file formats and maximum upload size need confirmation (mock validation must still exist).
- A-21: Whether patients can download files needs confirmation.
- A-22: Whether patients see records immediately or only after doctor approval needs confirmation.

### G. Reviews
- A-23: Review moderation — unspecified.
- A-24: Whether patients can edit/delete reviews — unspecified.

### H. Branding and localization
- A-25: Final logo/brand identity not supplied; placeholder branding in use.
- A-26: Final palette and typography not approved; spec palette (teal primary, muted blue secondary) is a direction, not a decision.
- A-27: Full English translation/localization strategy needs confirmation. Arabic error/UI messages are required by the spec; a lightweight language/direction config is assumed rather than a full i18n framework.

## Working assumptions made by us (not in the spec)

- **A-28 — React 18 + Vite 6 + Tailwind 3.** Stable majors chosen over newest (React 19 / Tailwind 4). Config-level swap if desired.
- **A-29 — Path alias `@/*` → `src/*`** since the spec does not set an import convention.
- **A-30 — Persistence is in-memory within mock adapters** (module-level stores), reset on reload. Frontend-only; no database is used even though one is available on the platform, per the user's explicit restriction.
- **A-31 — Spec sections are directives, not user prose.** The trailing Arabic sentence asking to send the prompt to Replit and store code on GitHub is treated as context, not a requirement for this environment: no Replit handoff or Version History guarantees are implied. This project is connected to the `amr-alodini/Sanus-Lara` GitHub repository.
- **A-32 — Language default.** Arabic-first messaging per spec ("human-readable Arabic messages") with English layout support; default direction at startup assumed LTR with an Arabic toggle, pending A-27.
- **A-33 — Mock OTP display.** Since no SMS is sent, the OTP code is assumed to be displayed in the UI (and/or logged in console) during the flow; exact expiry (A-02) defaults to 5 minutes / 3 attempts, configurable in mock config.
- **A-34 — Reschedule approval visibility.** Patients see approval/rejection outcomes because mock scenarios can be toggled to force each result; real approval is a clinic-side action on the employee dashboard.
