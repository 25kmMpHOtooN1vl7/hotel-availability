import { Router } from "express"

const router = Router()

router.get("/", async (req, res) => {
  // TODO: Parse check-in and check-out from the request (e.g. query params)
  // TODO: Validate dates; check-out must be after check-in
  // TODO: Load hotels and bookings via Prisma
  // TODO: For each hotel, compute availableRooms for the requested stay
  //       Occupancy: each night from check-in up to but NOT including check-out
  //       availableRooms = rooms free on EVERY night of the stay (min across nights)
  void req
  res.status(501).json({ error: "Not implemented" })
})

export default router
