# Hotel Availability API

> You have about **30 minutes**. Focus on **Required** first — you do **not** need to finish everything. We care most about your **thinking process**: talk through your approach, tradeoffs, and questions as you work.
>
> **Docs & lookup:** Express, Prisma, Node, MDN, and Google are fine for **syntax, APIs, and library usage** (e.g. route params, Prisma queries, date parsing). Please do **not** search for full solutions or step-by-step guides for this exercise.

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
