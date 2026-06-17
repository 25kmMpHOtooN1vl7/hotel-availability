import { Router } from "express"

// Part 1: return all hotels with bookings overlapping the requested stay
// Part 2: compute availableRooms from those bookings + totalRooms
//
// Helpful docs (syntax / APIs only — no need for prior Prisma experience):
// - Prisma findMany: https://www.prisma.io/docs/orm/prisma-client/queries/crud#read
// - Filter by date: https://www.prisma.io/docs/orm/prisma-client/queries/filtering-and-sorting
// - DateTime fields: https://www.prisma.io/docs/orm/prisma-client/special-fields-and-types/working-with-dates
// - Prisma client (already in src/lib/prisma.ts): https://www.prisma.io/docs/orm/prisma-client/setup-and-configuration/instantiate-prisma-client
// - Working findMany example: src/routes/hotels.ts
//
// Prisma date comparators (use with new Date("YYYY-MM-DD")):
//   eq  — equals
//   not — not equal
//   lt  — before
//   lte — on or before
//   gt  — after
//   gte — on or after
// Example: { checkIn: { gte: new Date("2026-06-30") } }
// Combine with AND / OR: https://www.prisma.io/docs/orm/prisma-client/queries/filtering-and-sorting
//
// Example — bookings with checkIn on or after 2026-06-30:
//   await prisma.booking.findMany({
//     where: { checkIn: { gte: new Date("2026-06-30") } },
//   })

const router = Router()

router.get("/", async (req, res) => {
  // TODO Part 1: parse checkIn / checkOut from req.query, validate, load hotels + overlapping bookings
  // TODO Part 2: compute availableRooms per hotel
  void req
  res.status(501).json({ error: "Not implemented" })
})

export default router
