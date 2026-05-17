# Implementation Plan - DentalOS

DentalOS is a modern, mobile-first SaaS for dental clinic management. This plan outlines the frontend-only implementation using React, Tailwind CSS, and client-side state management.

## Scope & Non-Goals
- **Scope**: Full UI/UX for clinic management, patient records, scheduling, billing, and a public booking portal.
- **Data**: Mock data with `localStorage` for persistence. No real database/Supabase.
- **Communication**: UI for WhatsApp/SMS center (no actual API integration).
- **Non-Goals**: Real backend, actual WhatsApp API integration, PDF generation (mocked), real SEO (limited to static meta tags).

## Assumptions
- The application will run as a Single Page Application (SPA).
- Users are primarily clinic staff (Admin, Dentist, Receptionist).
- Persistence is limited to the browser's `localStorage`.

## Affected Areas
- **Frontend Architecture**: React with `react-router-dom` for navigation.
- **State Management**: Context API or simple hooks with `localStorage` sync.
- **UI Components**: Shadcn UI (already present in `src/components/ui`).
- **Public Portal**: A separate set of routes for patient booking.

## Phase 1: Foundation & Navigation (frontend_engineer)
- Set up routing structure (`/dashboard`, `/calendar`, `/patients`, `/billing`, `/messages`, `/inventory`, `/settings`).
- Implement the main App Sidebar and Topbar using `Sidebar` components from Shadcn.
- Create a responsive Layout wrapper.
- Deliverable: Basic app shell with working navigation.

## Phase 2: Dashboard & Smart Scheduling (frontend_engineer)
- **Dashboard**: "Today's" summary cards and quick action buttons.
- **Calendar**: Full-featured calendar using `react-day-picker` or a custom grid.
  - Support for multiple "chairs" (columns).
  - Drag and drop (simplified or mock implementation).
  - Appointment modal (Add/Edit).
- Deliverable: Functional dashboard and interactive calendar.

## Phase 3: Patient Management & EHR (frontend_engineer)
- Patient list with search and filtering.
- Patient Profile view:
  - Mini EHR (Medical/Dental history).
  - Visit timeline.
  - Treatment notes.
  - Mock file upload UI for attachments/X-rays.
- Deliverable: CRUD for patients and detailed clinical views.

## Phase 4: Billing, Payments & Inventory (frontend_engineer)
- **Billing**: Invoice creation UI, list of outstanding balances, payment recording.
- **Inventory**: Simple table for stock levels, usage tracking UI, and low-stock alerts.
- Deliverable: Financial tracking and supply management screens.

## Phase 5: WhatsApp-Style Communication Center (frontend_engineer)
- Create a two-pane chat interface (Contact list + Chat window).
- Mock message templates (Reminders, Follow-ups).
- Broadcast message UI.
- Deliverable: A "WhatsApp-native" feeling communication module.

## Phase 6: Public Booking Portal & SEO (frontend_engineer)
- `/book`: Public landing page for the clinic.
- Multi-step booking flow (Service -> Date/Time -> Contact Info).
- Google Maps embed (Mock or static image).
- Deliverable: Public-facing appointment request page.

## Phase 7: RBAC & Final Polishing (quick_fix_engineer)
- Implement a mock Role-Based Access Control (hiding/showing features based on user role).
- Final CSS/UI tweaks for "Notion + Stripe" aesthetic.
- Mobile responsiveness audit and fixes.
- Add basic `localStorage` caching for offline-friendly feel.
- Deliverable: Polished, role-aware, production-ready frontend.
