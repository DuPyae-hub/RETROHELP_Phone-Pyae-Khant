# RetroHelp (New Build)

Split frontend/backend repo.

## Tech Stack
- Backend: Laravel 11 (API + Sanctum tokens)
- Frontend: React (Vite) + Tailwind (v4) + framer-motion

## Run Locally

### 1) Backend (Laravel API)
```bash
cd backend
cp .env.example .env 2>/dev/null || true
php artisan migrate
php artisan db:seed
php artisan serve --port 8000
```

The API base is:
`http://127.0.0.1:8000/api`

### 2) Frontend (React)
```bash
cd frontend
npm install
npm run dev
```

## Demo Accounts
(seeded by `php artisan db:seed`)
- Patient: `patient1` / `password`
- Clinic Staff: `staff1` / `password` (also login works with full name `Clinic Staff 1`)
- Admin: `admin1` / `password`

## Notes
- Patient privacy-first identity uses `nickname` (no patient email/full name stored).
- ART Center search is Township/Area only.
- Pill workflow enforces `Pending -> Received -> Given`.

