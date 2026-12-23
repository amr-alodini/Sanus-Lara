# SANUS LARA — Production-Grade Frontend Build Specification

Act as a Principal Frontend Architect, Senior React Engineer, UI/UX Designer, and Software Quality Engineer.

Your task is to design and implement the complete frontend of **Sanus Lara**, a multi-clinic appointment booking platform, using the exact technology stack and business requirements described below.

The result must be a complete, professional, responsive, maintainable frontend that runs locally and can be deployed directly to Vercel.

Do not produce merely a landing page, static prototype, or collection of disconnected screens. Build a functional frontend application with realistic mock data, working navigation, interactive components, typed services, validation, and coherent state management.

---

# (A) OBJECTIVE & SCOPE

## 1. Product Overview

Sanus Lara is a clinic booking platform that connects:

- Patients who discover clinics and doctors and book appointments.
- Doctors who manage their appointments and access patient medical information.
- Clinic employees who manage reception operations, appointments, and financial transactions.

The platform must support multiple independent clinics.

Each clinic has its own doctors, schedules, appointments, and operational data.

The frontend should provide two major experiences:

1. **Public and Patient Experience:** Discover clinics, browse specialties and doctors, view availability, book appointments, and manage bookings.
2. **Clinic Management Experience:** Provide separate dashboards and workflows for doctors and clinic employees.

## 2. Strict Frontend-Only Scope

This is exclusively a frontend implementation.

DO NOT:

- Create databases or database schemas.
- Implement backend APIs or server routes.
- Create authentication servers.
- Implement webhooks.
- Configure server-side sessions.
- Store secrets or private credentials.
- Assume backend functionality exists.
- Introduce Next.js, SSR, or server actions.

Instead, implement:

- Typed domain models and DTOs.
- Mock data.
- Asynchronous service adapters.
- Centralized API service interfaces.
- Simulated authentication and authorization.
- Predictable application state.
- Mock error and conflict responses.
- Configurable API/mock switching.

The architecture must make replacing mock services with real HTTP APIs straightforward without rewriting the UI.

## 3. Business Rules — Treat These as Requirements

### Patient identity and booking

- Patients verify their phone number through an OTP-based booking flow.
- A verified phone number identifies an existing patient or creates/reuses the corresponding patient identity.
- Booking must not automatically create a traditional application user account.
- Patient registration and booking identity must remain conceptually separate.
- Patients can access their bookings and medical files through an appropriate verified-phone experience.

### Authentication

- Doctors authenticate using username and password.
- Clinic employees authenticate using username and password.
- Patient OTP verification is used for patient booking and identity verification.
- Authentication in this implementation is mocked.

### Clinic relationships

- Each doctor belongs to one clinic.
- Each employee belongs to one clinic.
- Doctors must only see their own relevant clinic data.
- Employees must only access their clinic's operational data.
- Do not introduce an Admin role at this stage.
- Do not introduce a separate Clinic Admin role unless explicitly approved.

### Employee responsibilities

Employees handle clinic operations, including:

- Reception and appointment management.
- Payment recording.
- Patient-related operational tasks.
- Uploading medical files where permitted.

Do not invent a separate receptionist account type or financial account type. Model the agreed employee identity and represent operational capabilities through permissions or UI sections.

### Appointments

Supported appointment statuses:

- `pending`
- `confirmed`
- `completed`
- `cancelled`
- `no_show`

Patients can request a maximum of two appointment changes.

If an appointment change is requested less than 24 hours before the appointment, clinic approval is required.

### Payments

- Cash is the only agreed payment method.
- Payment states are unpaid and paid.
- Employees handle payment recording.
- Do not introduce online payments, credit cards, payment gateways, or payment integrations.

### Medical records

- Medical records belong to appointments/patients according to the domain model.
- Medical files are stored remotely in the future through file URLs.
- Doctors and the relevant patient can access medical files.
- Employees can upload files.
- Doctors are responsible for entering medical diagnoses and prescriptions.
- Do not expose medical information to unauthorized users.

### Reviews

- Patients can submit a review after an appointment is completed.
- Rating range: 1–5.
- A review is associated with its appointment.
- Prevent duplicate reviews for the same appointment in the frontend.

### AI features

- Do not implement AI diagnosis.
- Do not implement AI triage.
- If an informational assistant is included, it may only help users discover suitable doctors or specialties.
- Never present an AI-generated medical diagnosis or treatment recommendation.

---

# (B) REACT + VITE + TYPESCRIPT + TAILWIND STACK & FOLDER STRUCTURE

## 1. Locked Technology Stack

Use exactly:

- React
- Vite
- TypeScript
- Tailwind CSS
- React Router DOM
- TanStack Query for asynchronous data and caching
- React Hook Form
- Zod for validation
- Lucide React for icons
- date-fns for date manipulation

You may introduce small, justified supporting libraries, but avoid unnecessary dependencies.

Do not use:

- Next.js
- JavaScript instead of TypeScript
- Backend frameworks
- SSR
- Server actions
- Database clients
- Unnecessary UI frameworks that conflict with Tailwind.

Use strict TypeScript throughout the project.

## 2. Architecture Principles

Follow:

- Feature-based architecture.
- Separation of presentation and business logic.
- Reusable components.
- Typed service contracts.
- Centralized error handling.
- Centralized route definitions.
- Centralized design tokens.
- Predictable state transitions.
- Reusable form validation.
- Consistent naming conventions.

Components must not directly access mock arrays or make HTTP requests.

All data access must pass through the service layer.

## 3. Required Folder Structure

Create a clean structure similar to:

src/
  app/
    App.tsx
    router.tsx
    providers.tsx
    queryClient.ts
    layouts/
      PublicLayout.tsx
      PatientLayout.tsx
      DoctorLayout.tsx
      EmployeeLayout.tsx

  components/
    ui/
      Button.tsx
      Input.tsx
      Select.tsx
      Modal.tsx
      Dialog.tsx
      Badge.tsx
      Card.tsx
      Table.tsx
      Pagination.tsx
      Skeleton.tsx
      EmptyState.tsx
      ErrorState.tsx
      Spinner.tsx
      FormField.tsx
    common/
      Navbar.tsx
      Footer.tsx
      Sidebar.tsx
      PageHeader.tsx
      SearchBar.tsx
      StatusBadge.tsx
      ConfirmDialog.tsx
      ProtectedRoute.tsx

  features/
    auth/
    clinics/
    specialties/
    doctors/
    appointments/
    patients/
    schedules/
    payments/
    medical-records/
    reviews/
    dashboard/

  services/
    interfaces/
    adapters/
    api/
    index.ts

  mocks/
    data/
    handlers/
    scenarios/

  types/
    common.ts
    clinic.ts
    specialty.ts
    doctor.ts
    patient.ts
    user.ts
    appointment.ts
    schedule.ts
    payment.ts
    medical-record.ts
    review.ts
    api.ts

  hooks/
  contexts/
  lib/
    validation/
    date/
    permissions/
    formatters/
  config/
    env.ts
    routes.ts
    navigation.ts
  styles/
    globals.css
  utils/

public/
  images/
  icons/

Do not force every feature into one giant component.

## 4. Environment Configuration

Support:

VITE_API_BASE_URL=
VITE_USE_MOCKS=true

Create a centralized environment configuration module.

Requirements:

- Validate environment variables.
- Never expose secrets.
- Only use public VITE_ variables.
- Default to mocks in development.
- Make the API adapter selectable without modifying components.
- Fail clearly when a required production configuration is missing.

## 5. Service Adapter Architecture

Define service interfaces before implementing screens.

Example:

ClinicService:
- getClinics(params)
- getClinicById(id)
- searchClinics(params)

DoctorService:
- getDoctors(params)
- getDoctorById(id)
- getDoctorsByClinic(clinicId)
- getDoctorsBySpecialty(specialtyId)

AppointmentService:
- getAvailableSlots(params)
- createBooking(payload)
- getAppointmentById(id)
- getPatientAppointments(params)
- getClinicAppointments(params)
- getDoctorAppointments(params)
- confirmAppointment(id)
- cancelAppointment(id, payload)
- requestReschedule(id, payload)
- approveReschedule(id)
- rejectReschedule(id)

PatientService:
- verifyPhone(payload)
- verifyOtp(payload)
- getPatientProfile(id)
- getPatientMedicalRecords(id)

PaymentService:
- getPayments(params)
- recordCashPayment(payload)

MedicalRecordService:
- getMedicalRecords(params)
- createMedicalRecord(payload)
- uploadMedicalFile(payload)

ReviewService:
- createReview(payload)
- getDoctorReviews(doctorId)

AuthService:
- login(payload)
- logout()
- getCurrentSession()

These are frontend service contracts, not instructions to create backend endpoints.

Every adapter method must be asynchronous and typed.

Implement:
- Mock adapters.
- API adapters using fetch.
- Centralized API error handling.
- Configurable adapter selection.
- Simulated network delays.
- Simulated errors and conflicts.

The UI must not know which adapter is currently active.

---

# (C) DOMAIN ENTITIES & MOCK API CONTRACTS

## 1. Domain Entities

Implement TypeScript interfaces for the following entities.

### Clinic

Suggested fields:

- id
- name
- description
- address
- phone
- logo
- coverImage
- isActive
- specialties
- createdAt

Do not invent additional operational features such as branches or clinic subscriptions.

### Specialty

- id
- name
- description
- image

### Person

- id
- fullName
- phone
- email (optional)

### Patient

- id
- personId
- createdAt

Patient identity must remain separate from application login credentials.

### User

- id
- username
- displayName
- role
- clinicId (when applicable)
- isActive

Supported application roles:

- `doctor`
- `employee`

A patient may have a verified identity without having a traditional user account.

Do not add an admin role.

### Doctor

- id
- userId
- clinicId
- specialtyId
- fullName
- bio
- profileImage
- consultation information where available
- isActive

### Doctor Schedule

- id
- doctorId
- dayOfWeek
- startTime
- endTime
- availability information

Use the schedule data to generate mock available appointment slots.

Do not assume that a schedule itself guarantees an available booking slot.

### Appointment

- id
- patientId
- clinicId
- doctorId
- appointmentDate
- startTime
- status
- reason (optional)
- rescheduleCount
- createdAt
- updatedAt

Status union:

type AppointmentStatus =
  | "pending"
  | "confirmed"
  | "completed"
  | "cancelled"
  | "no_show";

### Payment

- id
- appointmentId
- amount
- status: "unpaid" | "paid"
- method: "cash"
- paidAt (optional)
- recordedBy

### Medical Record

- id
- appointmentId
- patientId
- doctorId
- diagnosis
- prescription
- notes
- createdAt
- updatedAt

### Medical Record File

- id
- medicalRecordId
- fileName
- fileUrl
- fileType
- uploadedBy
- createdAt

### Review

- id
- appointmentId
- patientId
- doctorId
- rating
- comment
- createdAt

## 2. API DTO Design

Separate request DTOs, response DTOs, and domain entities.

Examples:

CreateBookingRequest:
- clinicId
- doctorId
- patientId or verified patient identity
- appointmentDate
- slotId
- reason (optional)

CreateBookingResponse:
- appointment
- confirmationMessage

RescheduleRequest:
- appointmentId
- newDate
- newSlotId

RecordCashPaymentRequest:
- appointmentId
- amount

CreateReviewRequest:
- appointmentId
- rating
- comment

Do not allow the UI to determine payment totals or appointment permissions independently of the service/domain rules.

## 3. Mock Data Requirements

Create realistic mock data for:

- Multiple clinics.
- Multiple specialties.
- Multiple doctors per clinic.
- Different doctor schedules.
- Multiple patients.
- Appointments in every supported status.
- Paid and unpaid cash payments.
- Medical records and files.
- Doctor reviews.

Use realistic Arabic and English names and content.

Do not use the same record repeatedly to populate every screen.

Mock data should support:

- Search.
- Filters.
- Sorting.
- Pagination.
- Empty states.
- No-results states.
- Booking conflicts.
- Rescheduling.
- Cancellation.
- Permission restrictions.

Create separate mock scenarios for success, empty data, network failure, and booking conflict.

## 4. API Error Contract

Create a centralized typed error model.

Support:

- VALIDATION_ERROR
- NOT_FOUND
- UNAUTHORIZED
- FORBIDDEN
- SLOT_UNAVAILABLE
- BOOKING_CONFLICT
- RESCHEDULE_LIMIT_REACHED
- RESCHEDULE_APPROVAL_REQUIRED
- NETWORK_ERROR
- SERVER_ERROR

Display useful human-readable Arabic messages.

Never expose technical stack traces to users.

---

# (D) PAGES, USER FLOWS & STATE MACHINES

Implement all agreed user experiences.

## 1. Public Experience

### Home Page

Include:

- Professional Sanus Lara branding.
- Navigation.
- Main search section.
- Clinic discovery.
- Specialty discovery.
- Featured doctors.
- Clear appointment-booking CTA.
- How the platform works.
- Footer.

### Clinics Listing

Features:

- Search by clinic name.
- Filter by specialty.
- Filter by location where location data exists.
- Sorting.
- Pagination.
- Clinic cards.
- Loading skeletons.
- Empty results.
- Retry on error.

### Clinic Details

Display:

- Clinic information.
- Address and contact information.
- Available specialties.
- Associated doctors.
- Doctor discovery CTA.

### Specialties

Display specialties and their associated doctors.

### Doctors Listing

Features:

- Search by doctor name.
- Filter by specialty.
- Filter by clinic.
- Sorting.
- Pagination.

### Doctor Profile

Display:

- Doctor information.
- Specialty.
- Associated clinic.
- Biography.
- Schedule/availability.
- Available booking slots.
- Reviews where available.
- Book appointment CTA.

## 2. Patient Booking Flow

Implement the following complete workflow:

Step 1: Select clinic.

Step 2: Select specialty or doctor.

Step 3: View available doctors.

Step 4: Select doctor.

Step 5: Select available date.

Step 6: Select available time slot.

Step 7: Enter patient information.

Step 8: Enter phone number.

Step 9: Send simulated OTP.

Step 10: Verify OTP.

Step 11: Resolve the verified phone number to an existing patient or create/reuse the patient identity in the mock adapter.

Step 12: Review booking details.

Step 13: Submit booking.

Step 14: Display the resulting appointment status and confirmation.

Important:

- Do not create a traditional user account during booking.
- Do not claim an appointment is confirmed when its status is pending.
- Prevent duplicate submissions.
- Disable unavailable slots.
- Recheck availability before accepting a booking.
- Display conflict errors and allow selecting another slot.

The OTP must be simulated. Never implement real SMS delivery.

## 3. Patient Experience

Provide patient-facing screens for:

- My appointments.
- Appointment details.
- Upcoming appointments.
- Past appointments.
- Cancelled appointments.
- Rescheduling.
- Medical records.
- Medical files.
- Appointment reviews.

Patient access must use a mocked verified-phone session.

Do not assume that a patient has a username/password account.

### Patient Appointment Management

Cancellation:

- Show appointment details before cancellation.
- Require confirmation.
- Display the updated status.
- Prevent invalid cancellation transitions.

Rescheduling:

- Allow no more than two changes.
- Display the number of changes already used.
- Show available replacement slots.
- If the appointment is less than 24 hours away, mark the request as requiring clinic approval.
- Show the request as awaiting approval.
- Do not immediately represent a pending approval request as a completed reschedule.
- Allow the user to see approval or rejection results in the mock scenario.

The exact cancellation policy and the precise timing reference for the 24-hour rule must remain configurable and clearly documented as an assumption.

## 4. Doctor Dashboard

Doctor dashboard must include:

- Overview.
- Today's appointments.
- Upcoming appointments.
- Completed appointments.
- Appointment details.
- Patient information.
- Patient medical history where accessible.
- Medical record creation/editing.
- Diagnosis and prescription entry.
- Medical files access.
- Appointment status management where permitted.

Doctors must only see data belonging to their associated clinic and assigned/relevant patients.

Provide:

- Search.
- Status filters.
- Date filters.
- Sorting.
- Pagination.
- Empty states.
- Loading skeletons.
- Error handling.

Do not implement medical diagnosis automation.

## 5. Employee Dashboard

Employee dashboard must include:

- Operational overview.
- Appointment management.
- Reception queue.
- Patient lookup.
- Appointment details.
- Appointment confirmation.
- Appointment cancellation where permitted.
- Reschedule approval/rejection.
- Cash payment recording.
- Payment history.
- Medical file upload.

### Reception Queue

Provide a table/list containing:

- Patient name.
- Doctor.
- Appointment date.
- Appointment time.
- Status.
- Available actions.

Include:

- Search.
- Status filtering.
- Date filtering.
- Doctor filtering.
- Sorting.
- Pagination.

### Cash Payments

Employees can:

- View payment records.
- Identify unpaid appointments.
- Record cash payments.
- View paid appointments.
- Review payment history.

Validate payment amounts.

Do not introduce other payment methods.

### Medical File Upload

Provide a file upload interface with:

- File selection.
- File type validation.
- File size validation.
- Upload progress simulation.
- Success/error feedback.
- Uploaded file listing.

Use mock upload behavior and represent resulting files with mock URLs.

Employees may upload files but must not edit doctor diagnoses or prescriptions.

## 6. Appointment State Machine

Implement explicit status transition rules.

Initial booking:
- `pending`

Clinic operations:
- `pending` → `confirmed`
- `pending` → `cancelled`
- `confirmed` → `completed`
- `confirmed` → `cancelled`
- `confirmed` → `no_show`

Do not allow arbitrary status changes.

Keep transition validation centralized.

Rescheduling approval is a separate workflow state, not an additional appointment status.

Suggested frontend-only request states:

- `not_requested`
- `pending_approval`
- `approved`
- `rejected`

These states must not be presented as confirmed database entities. They are frontend workflow models for the mock implementation.

## 7. Authentication & Route Protection

Implement a mocked authentication provider.

Requirements:

- Login screen for doctors and employees.
- Simulated OTP verification for patients.
- Session context.
- Role-based route protection.
- Role-based navigation.
- Logout.
- Unauthorized screen.
- Not-found screen.

Use mock accounts for development.

The frontend must not be treated as a real security boundary. Clearly document that production authorization must be enforced by the future API.

---

# (E) EDGE CASES, UX & ACCESSIBILITY

## 1. Design Direction

Create a modern, trustworthy healthcare SaaS interface.

Visual characteristics:

- Clean.
- Minimal.
- Professional.
- Calm.
- Accessible.
- Consistent.
- Not overly decorative.

Use a consistent design system with centralized Tailwind tokens.

Suggested palette:

- Primary: healthcare teal/green.
- Secondary: muted blue.
- Background: soft neutral.
- Surface: white.
- Text: dark neutral.
- Success: green.
- Warning: amber.
- Error: red.

These are initial design directions, not an already-approved brand palette.

Create reusable tokens for:

- Colors.
- Typography.
- Spacing.
- Border radius.
- Shadows.
- Layout widths.
- Responsive breakpoints.

Use a consistent typography system supporting Arabic and English.

## 2. Responsive Design

Support:

- Mobile phones.
- Tablets.
- Desktop.
- Wide desktop screens.

Requirements:

- Responsive navigation.
- Mobile sidebar/drawer where appropriate.
- Responsive tables.
- Mobile-friendly appointment selection.
- No horizontal overflow.
- Proper spacing and readable typography.
- Consistent layouts across dashboards.

## 3. RTL/LTR Readiness

Arabic is an important interface language.

Implement RTL support properly.

Requirements:

- Use logical CSS properties.
- Support `dir="rtl"` and `dir="ltr"`.
- Ensure navigation, forms, tables, icons, and layouts work in both directions.
- Use appropriate font fallbacks.
- Do not manually reverse layouts with arbitrary CSS hacks.

Provide a centralized language/direction configuration.

Do not introduce an elaborate translation system unless necessary for the initial implementation.

## 4. Accessibility

Follow WCAG 2.1 AA principles where practical.

Implement:

- Semantic HTML.
- Accessible labels.
- Keyboard navigation.
- Visible focus states.
- Correct heading hierarchy.
- Accessible modal behavior.
- Focus management.
- Screen-reader-friendly status messages.
- Form error associations.
- Sufficient color contrast.
- Alternative text for meaningful images.
- Accessible buttons and interactive elements.

Never use color as the only indicator of appointment status.

## 5. Form Validation

Use React Hook Form + Zod.

Validate:

- Required patient information.
- Phone number format.
- OTP input.
- Appointment date.
- Slot selection.
- Review rating.
- Payment amount.
- Medical record fields.
- File type and size.
- Login fields.

Validation messages should be understandable and preferably available in Arabic.

Do not silently accept invalid values.

## 6. Required UI States

Every asynchronous feature must support:

### Loading
Display meaningful skeletons or loading indicators.

### Empty
Display a helpful message and relevant next action.

### Error
Display a clear error message and retry action.

### Success
Display confirmation and update the relevant screen.

### Conflict
When a slot becomes unavailable:

- Display a booking conflict message.
- Refresh available slots.
- Allow selecting another slot.
- Prevent duplicate bookings.

### Permission denied
Display a proper unauthorized/forbidden state.

### No results
Distinguish no matching search results from an empty database.

## 7. State Management

Use TanStack Query for asynchronous service state.

Use React Context or a lightweight local state solution for:

- Authentication session.
- Current user role.
- Language/direction.
- Global application preferences.

Use local component state for temporary UI interactions.

Implement:

- Query invalidation after mutations.
- Predictable optimistic updates only where safe.
- Rollback on failed mutations.
- Duplicate-submit prevention.
- Consistent error handling.
- Stable loading behavior.

For appointment creation, cancellation, and payment recording, prefer predictable server-like mock responses over optimistic updates that could misrepresent a booking or payment as successful.

## 8. Security-Conscious Frontend Behavior

Even though this is a mock frontend:

- Do not store passwords.
- Do not hardcode production credentials.
- Do not place private information in public environment variables.
- Avoid exposing sensitive medical information in unnecessary UI locations.
- Use role-aware navigation.
- Avoid treating hidden buttons as actual authorization.
- Keep mock patient data clearly separated from production configuration.

---

# (F) VERCEL SPA CONFIG & DEPLOYMENT CHECKLIST

## 1. Vercel Configuration

Create a `vercel.json` file at the project root.

Required configuration:

{
  "rewrites": [
    {
      "source": "/(.*)",
      "destination": "/index.html"
    }
  ]
}

This is mandatory because the application uses React Router DOM and client-side routing.

Refreshing a nested route must not produce a 404.

## 2. Vite Configuration

Use a clean Vite configuration.

Requirements:

- React plugin.
- TypeScript support.
- Tailwind CSS integration.
- Correct public asset paths.
- No hardcoded localhost production URLs.
- Environment-aware API configuration.
- Clean production output.

Use root-relative asset paths where appropriate.

## 3. TypeScript Requirements

Enable strict TypeScript.

Required checks:

- `strict: true`
- `noEmit: true` for the type-checking configuration.
- Avoid `any`.
- Avoid unnecessary type assertions.
- Avoid ignored TypeScript errors.
- Define proper DTOs and component prop types.

Create and verify a script:

" typecheck ": "tsc --noEmit"

Use the actual valid package script key `typecheck`, without spaces.

## 4. ESLint Requirements

Configure ESLint for:

- TypeScript.
- React.
- React Hooks.
- Accessibility where practical.

Resolve all errors before delivery.

Do not disable rules simply to make the build pass.

## 5. Required Package Scripts

Provide working scripts equivalent to:

- `npm run dev`
- `npm run typecheck`
- `npm run lint`
- `npm run build`
- `npm run preview`

The production build must run without errors.

## 6. Environment Files

Provide:

`.env.example`

Include only public frontend configuration:

VITE_API_BASE_URL=
VITE_USE_MOCKS=true

Never commit actual secrets.

Ensure Vercel environment variables are configured appropriately for the selected adapter.

## 7. Deployment Checklist

Before declaring the project complete, verify:

[ ] React + Vite + TypeScript + Tailwind are used.

[ ] React Router works.

[ ] Vercel SPA rewrite is configured.

[ ] Deep links work after refresh.

[ ] All routes render correctly.

[ ] Public and protected layouts work.

[ ] Mock authentication works.

[ ] Patient OTP booking flow works.

[ ] Clinic and doctor discovery works.

[ ] Available slots can be selected.

[ ] Booking conflicts are handled.

[ ] Appointment management works.

[ ] Rescheduling and approval scenarios work.

[ ] Cash payment recording works.

[ ] Medical records and file upload simulations work.

[ ] Doctor and employee role restrictions work in the UI.

[ ] Search, filters, sorting, and pagination work.

[ ] Loading, skeleton, empty, success, and error states exist.

[ ] Arabic RTL and English LTR layouts work.

[ ] Mobile and desktop layouts are responsive.

[ ] No TypeScript errors.

[ ] No ESLint errors.

[ ] `npm run build` succeeds.

[ ] No missing assets or broken imports.

[ ] No production secrets.

[ ] No accidental backend dependencies.

---

# 8. ASSUMPTIONS & OPEN QUESTIONS

Do not silently convert the following unresolved matters into agreed business requirements.

Keep uncertain decisions configurable and document them in `docs/ASSUMPTIONS.md`.

### A. Booking and authentication

1. Exact OTP expiration time and maximum verification attempts have not been established.
2. The precise patient access mechanism for returning users and their medical records needs confirmation.
3. Whether patients can update their personal information through the platform needs confirmation.

### B. Appointment policies

1. The exact cancellation deadline and cancellation restrictions are not fully specified.
2. Whether the 24-hour rescheduling rule is calculated from the appointment's local clinic time must be confirmed.
3. The exact behavior after a rejected rescheduling request needs confirmation.
4. The handling of expired pending appointments needs confirmation.
5. The precise appointment confirmation policy needs confirmation.

### C. Scheduling

1. Slot duration and buffer time have not been finalized.
2. Doctor working hours, breaks, holidays, and exceptional closures need confirmation.
3. Whether doctors can edit their own schedules needs confirmation.
4. The exact handling of simultaneous booking attempts must eventually be enforced by the backend.

### D. Clinic operations

1. A separate Clinic Admin role has not been approved.
2. The latest simplified model uses an Employee role rather than separate Receptionist and Finance account types.
3. Employee permission granularity needs confirmation.
4. Platform-wide administration is outside the current agreed frontend role scope.

### E. Payments

1. Currency and exact payment calculation rules need confirmation.
2. Whether partial payments are allowed is unspecified.
3. Whether payments can be reversed or corrected is unspecified.
4. Do not implement refunds or payment gateways without approval.

### F. Medical records

1. Allowed file formats and maximum upload size need confirmation.
2. Whether patients can download files needs confirmation.
3. Whether patients can view records immediately or only after doctor approval needs confirmation.

### G. Reviews

1. Whether reviews require moderation is unspecified.
2. Whether patients can edit or delete reviews is unspecified.

### H. Branding and localization

1. Final logo and brand identity have not been supplied.
2. Final color palette and typography have not been approved.
3. The complete English translation and localization strategy need confirmation.

Implement sensible presentation defaults where necessary, but do not turn these defaults into permanent business rules.

---

# 9. EXECUTION INSTRUCTIONS

Work in the following order:

PHASE 1 — Project foundation:
- Initialize Vite + React + TypeScript.
- Configure Tailwind.
- Configure ESLint.
- Configure React Router.
- Configure Vercel SPA fallback.
- Create the folder structure.

PHASE 2 — Domain and services:
- Define domain types.
- Define DTOs.
- Create service interfaces.
- Implement mock adapters.
- Create mock data and scenarios.
- Configure environment switching.

PHASE 3 — Shared design system:
- Implement layouts.
- Implement reusable UI components.
- Establish design tokens.
- Implement RTL/LTR support.
- Implement responsive navigation.

PHASE 4 — Public and patient experience:
- Home.
- Clinics.
- Specialties.
- Doctors.
- Profiles.
- OTP verification.
- Booking.
- Patient appointments.
- Medical records.
- Reviews.

PHASE 5 — Clinic experience:
- Doctor dashboard.
- Employee dashboard.
- Reception queue.
- Appointment management.
- Rescheduling approval.
- Cash payments.
- Medical records and uploads.

PHASE 6 — Quality assurance:
- Test all workflows.
- Test role restrictions.
- Test edge cases.
- Test empty/error/loading states.
- Test responsive layouts.
- Test RTL/LTR.
- Run TypeScript checks.
- Run ESLint.
- Run production build.

## Final Delivery Requirements

Deliver:

1. Complete source code.
2. Working project configuration.
3. `vercel.json`.
4. `.env.example`.
5. Realistic mock data.
6. Typed service architecture.
7. All required frontend pages.
8. Functional navigation and interactions.
9. `README.md` with installation, development, mock configuration, and Vercel deployment instructions.
10. `docs/ASSUMPTIONS.md` documenting unresolved decisions.

Do not stop after generating the project structure or a landing page.

Do not leave major screens as placeholders.

Do not claim a feature works if it is only visually represented.

Every implemented workflow must be testable through the UI using mock data.

**Definition of Done:**

The final result must be a complete, coherent, production-quality frontend codebase that passes:

`npm run typecheck`

`npm run lint`

`npm run build`

And can be deployed to Vercel with working SPA routing.

Prioritize architectural correctness, business-rule consistency, maintainability, accessibility, and a polished healthcare user experience over unnecessary visual complexity.

لدي هذا البرومت اريد ارساله ل replit  لكي ينفذ لي المشروع باحترافيه ضمن الخطه المجانيه 
وتخزين الكود في مستودع في جيت هاب 
