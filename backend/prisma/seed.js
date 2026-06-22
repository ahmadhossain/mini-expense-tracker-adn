import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function seed() {
  await prisma.user.createMany({
    data: [{ name: 'john', email: 'john@gmail.com' }],
  })
}

seed().then(() => prisma.$disconnect())
