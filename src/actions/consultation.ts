'use server'

import prisma from '@/lib/prisma'
import { getServerSession } from 'next-auth/next'
import { authOptions } from '@/lib/auth'
import { revalidatePath } from 'next/cache'

export async function submitConsultation(formData: FormData) {
  const session = await getServerSession(authOptions)

  const name = formData.get('name') as string
  const email = formData.get('email') as string
  const phone = formData.get('phone') as string | null
  const subject = formData.get('subject') as string
  const message = formData.get('message') as string
  const budget = formData.get('budget') as string | null

  if (!name || !email || !subject || !message) {
    return { success: false, error: 'Please fill in all required fields.' }
  }

  try {
    await prisma.consultation.create({
      data: {
        name,
        email,
        phone: phone || undefined,
        subject,
        message,
        budget: budget || undefined,
        userId: session?.user?.id || undefined,
      },
    })

    revalidatePath('/admin/consultations')
    return { success: true }
  } catch (error) {
    console.error('Consultation submission error:', error)
    return { success: false, error: 'Failed to submit consultation. Please try again.' }
  }
}

export async function getAllConsultationsAdmin() {
  return prisma.consultation.findMany({
    include: { user: { select: { name: true, email: true } } },
    orderBy: { createdAt: 'desc' },
  })
}

export async function updateConsultationStatus(
  id: string,
  status: 'PENDING' | 'IN_REVIEW' | 'CONTACTED' | 'CLOSED',
  adminNotes?: string
) {
  return prisma.consultation.update({
    where: { id },
    data: { status, ...(adminNotes !== undefined && { adminNotes }) },
  })
}
