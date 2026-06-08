import express from "express"
import availabilityRouter from "./routes/availability"
import hotelsRouter from "./routes/hotels"

const app = express()
const PORT = process.env.PORT ?? 3000

app.use(express.json())

app.get("/health", (_req, res) => {
  res.json({ ok: true })
})

app.use("/hotels", hotelsRouter)
app.use("/availability", availabilityRouter)

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`)
})
