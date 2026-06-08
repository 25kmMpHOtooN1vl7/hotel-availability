import express from "express"
import availabilityRouter from "./routes/availability"

const app = express()
const PORT = process.env.PORT ?? 3000

app.use(express.json())

app.get("/health", (_req, res) => {
  res.json({ ok: true })
})

app.use("/availability", availabilityRouter)

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`)
})
