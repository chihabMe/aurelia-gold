'use server'

import bcrypt from 'bcryptjs'
import prisma from '@/lib/prisma'

export async function registerUser(data: {
  name: string
  email: string
  password: string
}) {
  const existing = await prisma.user.findUnique({ where: { email: data.email } })
  if (existing) {
    return { success: false, error: 'An account with this email already exists.' }
  }

  const passwordHash = await bcrypt.hash(data.password, 12)

  await prisma.user.create({
    data: {
      name: data.name,
      email: data.email,
      passwordHash,
    },
  })

  return { success: true }
}

export async function getUserProfile() {
  return null // Placeholder — replace with real session lookup
}
