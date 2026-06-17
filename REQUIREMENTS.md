# Hotel Availability API

> You have about **30 minutes**. Work through **Part 1** first — you do **not** need to finish everything. We care most about your **thinking process**: talk through your approach, tradeoffs, and questions as you work.
>
> Before coding, talk through your approach.
>
> **Docs & lookup:** Express, Prisma, Node, MDN, and Google are fine for **syntax, APIs, and library usage** (e.g. route params, Prisma queries, date parsing). Please do **not** search for full solutions or step-by-step guides for this exercise.

## Context

Build an Express API that reports how many rooms are still available at each hotel for a requested stay.

**Occupancy rule:** a guest occupies a room on each night from **check-in** up to, but **not including**, **check-out**. The check-out date itself does not count.

Example: check-in `2025-01-01`, check-out `2025-01-03` → occupied nights are `2025-01-01` and `2025-01-02` only.

A booking overlaps a requested stay when it occupies any of those same nights.

## Provided

- Express + TypeScript starter
- PostgreSQL via Docker Compose (`docker compose up -d`)
- Prisma schema with `Hotel` and `Booking` models, migrations, and seed data
- `PrismaClient` singleton in `src/lib/prisma.ts`
- Server entry in `src/index.ts` with a `/health` route
- Availability route file stubbed at `src/routes/availability.ts`
- Working Prisma example at `GET /hotels` in `src/routes/hotels.ts`

## Data model (already defined)

**Hotel** — `id`, `name`, `totalRooms`

**Booking** — `id`, `hotelId`, `checkIn`, `checkOut` (dates)

---

## Part 1 — Bookings for the requested stay

Expose `GET /availability` with **check-in** and **check-out** query params (e.g. `?checkIn=2026-06-17&checkOut=2026-06-21`).

Return an **array** with one entry per hotel. Each entry should include the hotel and the **bookings that overlap** the requested stay (using the occupancy rule above).

Example response shape (field names may vary):

```json
[
  {
    "hotelId": "…",
    "name": "Grand Plaza",
    "totalRooms": 5,
    "bookings": [
      { "id": "…", "checkIn": "2026-06-17", "checkOut": "2026-06-19" },
      { "id": "…", "checkIn": "2026-06-18", "checkOut": "2026-06-21" }
    ]
  },
  {
    "hotelId": "…",
    "name": "Mountain Lodge",
    "totalRooms": 2,
    "bookings": []
  }
]
```

### Part 1 behavior

- Return **all hotels**, including those with no overlapping bookings
- Validate input (missing or invalid dates, check-out on or before check-in) with appropriate HTTP status codes
- Use the seeded database — run migrations and seed before starting

---

## Part 2 — Calculate `availableRooms`

Using the bookings from Part 1, add **`availableRooms`** to each hotel:

- A room is available for the requested period only if it is free on **every occupied night** of that period
- `availableRooms` = how many rooms can still be booked for the full stay (not a per-night breakdown)

Example response shape:

```json
[
  { "hotelId": "…", "name": "Grand Plaza", "availableRooms": 2 },
  { "hotelId": "…", "name": "Seaside Inn", "availableRooms": 0 }
]
```

Return all hotels, including those with `availableRooms: 0`.

---

## Bonus (if time permits)

- Filter query param to return only hotels with `availableRooms > 0`
- `POST` endpoint to create a new booking, reusing the same occupancy rules
