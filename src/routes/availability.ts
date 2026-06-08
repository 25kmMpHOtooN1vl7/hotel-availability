import { Router } from "express"

const router = Router()

router.get("/", async (req, res) => {
  void req
  res.status(501).json({ error: "Not implemented" })
})

export default router
