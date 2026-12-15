# PageTurn — Student Library Reservation System

A responsive student-facing library app built with React, Vite, Tailwind CSS, and browser LocalStorage. No backend, database, or API is used.

## Run locally

Requirements: Node.js 18 or newer and npm.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. Create a student account to get started. Student accounts and library activity are saved in the current browser.

For a production build:

```bash
npm run build
npm run preview
```

The static output is written to `dist/` and can be served by Nginx or another static web server. Configure the web server to fall back to `index.html` for application routes if client-side routing is added later.

## Features

- Student registration and login, profile editing, and logout.
- SHA-256 password hashes and LocalStorage-only sessions.
- Dashboard with collection totals, availability, recent additions, and search.
- Book browsing by title, author, category, or ISBN; category filters and book details.
- One-click reservations, duplicate-active-reservation prevention, and cancellation.
- Reservation history and responsive layouts for desktop and mobile.
- Sample catalog of 18 books, initialized only when no catalog is saved yet.

## Data and privacy

The catalog, student accounts, reservations, and active session are stored in browser LocalStorage. Data is local to the browser profile and is not synced between devices. Clearing browser storage removes this data. Client-side password hashing is suitable only for this offline academic demonstration; it is not a substitute for server-side authentication in a production service.

## Project structure

```text
src/
  components/   Shared shell, book cards, dialogs, and toast
  context/      Student, catalog, and reservation state
  data/         First-visit sample catalog
  pages/        Login, dashboard, browsing, reservations, profile
  utils/        LocalStorage and password hashing
```
"# spm_project" 

hey
hiii

