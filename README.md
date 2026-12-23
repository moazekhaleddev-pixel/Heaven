# The Wild Oasis (34-Heaven)

An internal boutique hotel management dashboard built with **React**, **Vite**, **TanStack React Query (v4)**, **React Hook Form**, **styled-components**, and **Supabase**. The application streamlines cabin inventory management, booking lifecycles, guest check-ins/check-outs, staff accounts, and operational analytics.

---

## Key Features

- **Authentication & Access Control**: Email/password sign-in via Supabase Auth, protected routes, current-user profile updates, and staff user registration.
- **Dashboard & Analytics**: Real-time KPI summaries (bookings, sales, check-ins, occupancy rate), recent stay activity, stay-duration charts, and sales-over-time visualizations.
- **Cabins Management**: Full CRUD workflows (create, edit, duplicate, delete) with capacity, pricing, discount, photo upload to Supabase Storage, and status filtering.
- **Bookings Operations**: Paginated booking tables, filtering by status (`unconfirmed`, `checked-in`, `checked-out`), sorting, detailed booking views, check-in flows (with optional breakfast add-on), check-out transitions, and booking deletion.
- **Hotel Settings**: Persistent configuration for minimum/maximum nights per booking, maximum guests per cabin, and breakfast pricing.
- **Theme Support**: Global Dark Mode / Light Mode toggle persisted across sessions via CSS custom property design tokens.

---

## Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Framework & Build** | React, Vite |
| **Server State & Data** | TanStack React Query v4, Supabase (PostgreSQL, Auth, Storage) |
| **Forms & Routing** | React Hook Form, React Router |
| **Styling** | styled-components, CSS custom property design tokens |
| **Tooling & Quality** | ESLint, Git / GitHub |

---

## Architecture & Conventions

- **Unidirectional Dependency Flow**: `services` (Supabase API calls) -> `hooks` (React Query queries/mutations & UI state) -> `components` / `pages`.
- **Feature-Oriented Structure**: Domain logic is grouped by feature (`authentication`, `bookings`, `cabins`, `check-in-out`, `dashboard`, `settings`) with shared primitives in `ui/` and global tokens/styles in `styles/`.
- **Cache Invalidation**: Mutations invalidate or update targeted React Query keys so tables, drawers, and dashboard metrics stay synchronized without full reloads.

---

## Project Structure

```text
34-Heaven/
├── public/
├── src/
│   ├── features/
│   │   ├── authentication/
│   │   ├── bookings/
│   │   ├── cabins/
│   │   ├── check-in-out/
│   │   ├── dashboard/
│   │   └── settings/
│   ├── hooks/
│   ├── pages/
│   ├── services/
│   ├── styles/
│   ├── ui/
│   ├── utils/
│   ├── App.jsx
│   └── main.jsx
├── .env.example
├── .gitignore
├── index.html
├── package.json
└── vite.config.js
```

---

## Getting Started

### Prerequisites

- **Node.js** (LTS recommended) and `npm`
- A **Supabase** project with tables for `cabins`, `bookings`, `guests`, and `settings`, plus a storage bucket for cabin images

### 1. Clone & Install

```bash
git clone https://github.com/moazkhaleddev-pixel/Heaven.git
cd Heaven
npm install
```

### 2. Configure Environment Variables

Create a `.env` file in the project root (ignored by Git):

```env
VITE_SUPABASE_PUKETS_URL=PUKETS_URL
VITE_SUPABASE_URL=SUPABASE_URL
VITE_SUPABASE_KEY=SUPABASE_ANON_API_KEY
```

### 3. Run Locally

```bash
npm run dev
```

### 4. Build for Production

```bash
npm run build
npm run preview
```

---

## Database & Security Notes

- Keep `.env` out of version control and rotate keys immediately if ever exposed.
- Configure **Supabase Row Level Security (RLS)** policies on `cabins`, `bookings`, `guests`, and `settings` so only authenticated staff can read or mutate operational records.
- Ensure Supabase Storage bucket policies allow authorized uploads and public/signed reads matching your client configuration.

---

## Roadmap / Current Status

- Core cabin, booking, check-in/check-out, and settings modules
- Authentication flows, dashboard analytics, and Dark Mode polish

---

## Author

**Moaz Khaled** — Junior Front-End Developer (React Ecosystem & CS Undergraduate)  
GitHub: [moazkhaleddev-pixel](https://github.com/moazkhaleddev-pixel)