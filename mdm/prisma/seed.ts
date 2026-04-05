import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  const ownerEmail = process.env.ALLOWED_EMAIL || 'xos.owner@gmail.com'
  const defaultPassword = process.env.OWNER_PASSWORD || 'NexusAdmin2024!'

  const existingUser = await prisma.user.findUnique({
    where: { email: ownerEmail },
  })

  if (existingUser) {
    console.log(`Owner account already exists: ${ownerEmail}`)
    return
  }

  const passwordHash = await bcrypt.hash(defaultPassword, 12)

  const user = await prisma.user.create({
    data: {
      email: ownerEmail,
      passwordHash,
      name: 'System Owner',
      role: 'OWNER',
      emailVerified: true,
    },
  })

  console.log(`Created owner account: ${user.email}`)
  console.log(`Default password: ${defaultPassword}`)
  console.log('CHANGE THIS PASSWORD IMMEDIATELY AFTER FIRST LOGIN!')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
