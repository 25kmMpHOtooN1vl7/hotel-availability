# Hotel Availability API

> You have about **30 minutes**. Focus on **Required** first. Think aloud and ask questions. You may use Express, Prisma, or MDN docs.

## Context

Build an Express API that reports how many rooms are still available at each hotel for a requested stay.

**Occupancy rule:** a guest occupies a room on each night from **check-in** up to, but **not including**, **check-out**. The check-out date itself does not count.

Example: check-in `2025-01-01`, check-out `2025-01-03` → occupied nights are `2025-01-01` and `2025-01-02` only.

## Provided

- Express + TypeScript starter
- PostgreSQL via Docker Compose (`docker compose up -d`)
- Prisma schema with `Hotel` and `Booking` models, migrations, and seed data
- `PrismaClient` singleton in `src/lib/prisma.ts`
- Server entry in `src/index.ts` with a `/health` route
- Availability route file stubbed at `src/routes/availability.ts`

## Data model (already defined)

**Hotel** — `id`, `name`, `totalRooms`

**Booking** — `id`, `hotelId`, `checkIn`, `checkOut` (dates)

## Required

### Availability endpoint

Expose an endpoint that accepts a **check-in date** and **check-out date** and returns an **array** describing each hotel and how many rooms can still be booked for that entire stay.

- A room is available for the requested period only if it is free on **every occupied night** of that period (using the occupancy rule above)
- For each hotel, `availableRooms` = how many rooms can still be booked for the full period (not per-night breakdown)

Example response shape (field names may vary):

```json
[
  { "hotelId": "…", "name": "Grand Plaza", "availableRooms": 2 },
  { "hotelId": "…", "name": "Seaside Inn", "availableRooms": 0 }
]
```

### Behavior

- Return all hotels, including those with `availableRooms: 0`
- Use the seeded database — run migrations and seed before starting (see Getting started)
- Validate input (missing or invalid dates, check-out on or before check-in) with appropriate HTTP status codes

## Bonus (if time permits)

- Filter query param to return only hotels with `availableRooms > 0`
- `POST` endpoint to create a new booking, reusing the same occupancy rules
- Tests for the availability calculation

## Out of scope

- Authentication
- Frontend UI
- Payment or room assignment to a specific room number

## Getting started

### Local

```bash
cp .env.example .env
docker compose up -d
npm install
npx prisma migrate dev
npx prisma db seed
npm run dev
```

### CodeSandbox

1. **Import** the `hotel-availability` folder from GitHub (or upload a zip).
2. CodeSandbox reads `.codesandbox/docker-compose.yml` and starts Postgres automatically. If the database is not ready, use **Restart branch** once from the sandbox menu.
3. Setup runs automatically via `.codesandbox/tasks.json` (`npm install`, migrate, seed). The API dev server starts on port **3000**.
4. Confirm `DATABASE_URL` in `.env` matches the Docker database (copied from `.env.example`):

   ```
   postgresql://interview:interview@localhost:5432/hotel_availability
   ```

5. Test:

   ```bash
   curl http://localhost:3000/health
   ```

**Interviewer:** run migrate + seed before the candidate starts, and verify `/health` returns `{"ok":true}`. The candidate should not spend time provisioning the database.

**Alternative:** use a hosted Postgres (Neon, Supabase, etc.), set `DATABASE_URL` in sandbox secrets, and run `npx prisma migrate deploy && npx prisma db seed` once.

Server runs at `http://localhost:3000`. Test endpoints with `curl` or any HTTP client.

## Acceptance criteria

- [ ] Endpoint accepts check-in and check-out and returns an array per hotel
- [ ] Check-out date is excluded from occupancy (for both the query and existing bookings)
- [ ] `availableRooms` reflects the minimum free capacity across all nights in the stay
- [ ] Works against seeded hotels and bookings
- [ ] Invalid date input returns a sensible error response

### Bonus acceptance

- [ ] Optional filter for hotels with availability
- [ ] Create-booking endpoint validates overlaps correctly
