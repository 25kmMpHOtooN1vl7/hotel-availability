import { createConnection } from "net"

const host = process.env.PGHOST ?? "localhost"
const port = Number(process.env.PGPORT ?? 5432)
const timeoutMs = 90_000
const intervalMs = 2_000

function tryConnect(): Promise<void> {
  return new Promise((resolve, reject) => {
    const socket = createConnection({ host, port }, () => {
      socket.end()
      resolve()
    })

    socket.on("error", (err) => {
      socket.destroy()
      reject(err)
    })
  })
}

async function waitForPostgres(): Promise<void> {
  const started = Date.now()
  let attempt = 0

  while (Date.now() - started < timeoutMs) {
    attempt += 1
    try {
      await tryConnect()
      console.log(`Postgres ready at ${host}:${port} (attempt ${attempt})`)
      return
    } catch {
      console.log(`Waiting for Postgres at ${host}:${port}... (attempt ${attempt})`)
      await new Promise((r) => setTimeout(r, intervalMs))
    }
  }

  throw new Error(
    `Timed out after ${timeoutMs / 1000}s waiting for Postgres at ${host}:${port}. ` +
      "In CodeSandbox: Restart branch once, then run the Start Postgres task, then DB Setup (retry).",
  )
}

waitForPostgres()
