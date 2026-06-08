import { Router } from "express"
import { prisma } from "../lib/prisma"

const router = Router()

router.get("/", async (_req, res) => {
  const hotels = await prisma.hotel.findMany({
    orderBy: { name: "asc" },
  })

  res.json(hotels)
})

export default router
