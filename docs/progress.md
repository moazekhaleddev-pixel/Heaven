# Project Progress — 34-Everewood (The Wild Oasis)

**Tech Stack:** React, Vite, Styled-Components (CSS Design Tokens), TanStack React Query v4, React Router DOM, React Hook Form, Supabase (`@supabase/supabase-js` v2), React Hot Toast.
**Architecture:** Unidirectional dependency flow (`services` <- `hooks` <- `features/pages/ui`).

---

## Completed Modules

### 1. Core UI & Design System (`src/styles/` & `src/ui/`)

- [x] Configured `GlobalStyles.jsx` with full CSS design tokens (colors, typography clamps, spacing grid, shadows, dark/light theme support).
- [x] Built reusable UI primitives: `Btn`, `Input` (`StyledInput`, `StyledLabel`), `InputContainer`, `Heading`, `StyledForm`, `SpinnerMini`, `Modal` (Compound Component with `createPortal`), and layout components (`AppLayout`, `Header`, `Sidebar`).

### 2. Cabins Management (`src/features/cabins/`)

- [x] Implemented full CRUD operations (`getCabins`, `createEditCabin`, `deleteCabin`) with Supabase Storage image uploads, old image cleanup, and error rollback.
- [x] Built cabin table, filtering/sorting, and `Form.jsx` with `react-hook-form` and `InputContainer` inline validation.

### 3. Bookings & Check-in / Check-out (`src/features/bookings/` & `src/features/check-in-out/`)

- [x] Implemented server-side pagination, status filtering, sorting, and search query handling with automatic page reset to `1`.
- [x] Built booking details view, check-in workflow (optional breakfast calculation & payment confirmation), check-out workflow, and booking deletion.

### 4. Authentication — Login, Session, Route Guards & Logout (`src/features/auth/`)

- [x] **Login Flow:** `login()` service, `useLogin` hook (seeding `["user"]` cache + toast + redirect to `/dashboard`), and `LoginForm.jsx` / `Login.jsx` with `react-hook-form` validation, password toggle, and loading state.
- [x] **Session & Route Protection:** `getCurrentUser()` service, `useUser` hook (`["user"]` query + role via `app_metadata.role`), `Spinner.jsx`, `ProtectedRoute.jsx`, and `GuestRoute.jsx`.
- [x] **Logout Flow & Header Integration:** `logOut()` service, `useLogout` hook, `LogoutConfirmation.jsx` modal, `LogoutBtn.jsx` trigger, and integration inside `Header` (`src/ui/Header.jsx`).

### 5. User Management & Role-Based Access (`src/features/users/` & Supabase Edge Function)

- [x] **Edge Function (`manage-users`):** Admin-only actions (`list`, `invite`, `delete`) plus `complete-invite` flow using `app_metadata.role` and `needs_password_setup`.
- [x] **Role Assignment:** Supported inviting users as `admin` or `user` securely via role whitelist in the Edge Function (`apiUsers.js` sends `role: isAdmin ? "admin" : "user"`).
- [x] **Invite User UI:** Built `InviteUserForm.jsx` (with `fullName`, `email`, and `isAdmin` checkbox) following `UpdateSettingsForm.jsx` patterns, validation rules (required, whitespace guard, email regex), and modal integration.

### 6. App Header (`src/ui/Header.jsx` & `src/features/authentication/UserAvatar.jsx`)

- [x] Completed header layout with user display (`UserAvatar` / `HeaderMenu` polish alongside `LogoutBtn`).

### 7. User Account (`src/features/auth/` / Account Page)

- [x] Update user profile details (full name and avatar image upload).
- [x] Password update (`UpdatePasswordForm`) in the Account page.

### 8. Dark Mode Toggle

- [x] Theme switcher persisting preference in `localStorage` and syncing `data-theme`.

### 9. Dashboard

- [x] Dashboard Stat card component (`src/features/dashboard/Stat.jsx`) — reusable stat card with circular icon, uppercase title, value, and token-based styling; not yet integrated.

- [x] Dashboard Stats flex wrapper (`src/features/dashboard/Stats.jsx`) — responsive flex-wrap container with token-based gap and child sizing; not yet integrated.

- [x] Dashboard Stats UI pieces (`src/features/dashboard/Stat.jsx`, `Stats.jsx`, `StatsSkeleton.jsx`) — reusable stat card, responsive flex wrapper, and 4-card loading skeleton; not yet integrated into DashboardLayout.
---

## In Progress

---

## Upcoming Backlog

- None — **Dashboard Analytics** is the final remaining module.
