import { PrismaClient } from "@prisma/client"

const prisma = new PrismaClient()

async function main() {
  await prisma.booking.deleteMany()
  await prisma.hotel.deleteMany()

  const grandPlaza = await prisma.hotel.create({
    data: { name: "Grand Plaza", totalRooms: 5 },
  })

  const seasideInn = await prisma.hotel.create({
    data: { name: "Seaside Inn", totalRooms: 3 },
  })

  await prisma.hotel.create({
    data: { name: "Mountain Lodge", totalRooms: 2 },
  })

  // Grand Plaza: overlapping bookings mid-June 2026
  await prisma.booking.createMany({
    data: [
      {
        hotelId: grandPlaza.id,
        checkIn: new Date("2026-06-17"),
        checkOut: new Date("2026-06-19"),
      },
      {
        hotelId: grandPlaza.id,
        checkIn: new Date("2026-06-18"),
        checkOut: new Date("2026-06-21"),
      },
      {
        hotelId: grandPlaza.id,
        checkIn: new Date("2026-06-10"),
        checkOut: new Date("2026-06-12"),
      },
    ],
  })

  // Seaside Inn: fully booked Jun 22–23 (nights Jun 22, 23)
  await prisma.booking.createMany({
    data: [
      {
        hotelId: seasideInn.id,
        checkIn: new Date("2026-06-22"),
        checkOut: new Date("2026-06-24"),
      },
      {
        hotelId: seasideInn.id,
        checkIn: new Date("2026-06-22"),
        checkOut: new Date("2026-06-25"),
      },
      {
        hotelId: seasideInn.id,
        checkIn: new Date("2026-06-22"),
        checkOut: new Date("2026-06-26"),
      },
    ],
  })

  // Mountain Lodge: no bookings seeded
}

main()
  .then(async () => {
    await prisma.$disconnect()
  })
  .catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
    process.exit(1)
  })
