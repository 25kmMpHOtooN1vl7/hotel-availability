import { Router } from "express"

// Helpful docs (syntax / APIs only — no need for prior Prisma experience):
// - Prisma findMany: https://www.prisma.io/docs/orm/prisma-client/queries/crud#read
// - Filter by date (gte, lt, AND): https://www.prisma.io/docs/orm/prisma-client/queries/filtering-and-sorting
// - DateTime fields: https://www.prisma.io/docs/orm/prisma-client/special-fields-and-types/working-with-dates
// - Prisma client (already in src/lib/prisma.ts): https://www.prisma.io/docs/orm/prisma-client/setup-and-configuration/instantiate-prisma-client
// - Working findMany example: src/routes/hotels.ts
//
// Example — bookings with checkIn on or after 2026-06-30:
//   await prisma.booking.findMany({
//     where: { checkIn: { gte: new Date("2026-06-30") } },
//   })

const router = Router()

router.get("/", async (req, res) => {
  void req
  res.status(501).json({ error: "Not implemented" })
})

export default router
