'use server'

import prisma from '@/lib/prisma'
import { getServerSession } from 'next-auth/next'
import { authOptions } from '@/lib/auth'
import { redirect } from 'next/navigation'
import { revalidatePath } from 'next/cache'

export async function getUserOrders() {
  const session = await getServerSession(authOptions)
  if (!session?.user?.id) return []

  return prisma.order.findMany({
    where: { userId: session.user.id },
    include: {
      orderItems: {
        include: {
          product: { select: { name: true, images: true } },
        },
      },
    },
    orderBy: { createdAt: 'desc' },
  })
}

export async function getAllOrdersAdmin() {
  return prisma.order.findMany({
    include: {
      user: { select: { name: true, email: true } },
      orderItems: {
        include: { product: { select: { name: true } } },
      },
    },
    orderBy: { createdAt: 'desc' },
  })
}

export async function updateOrderStatus(
  id: string,
  status: 'PENDING' | 'CONFIRMED' | 'SHIPPED' | 'DELIVERED' | 'CANCELLED'
) {
  await prisma.order.update({ where: { id }, data: { status } })
  revalidatePath('/admin/orders')
}

export async function createOrder(data: {
  shippingAddress: any
  orderItems: { productId: string; quantity: number; unitPrice: number }[]
  totalAmount: number
  notes?: string
}) {
  const session = await getServerSession(authOptions)
  
  const orderData: any = {
    shippingAddress: JSON.stringify(data.shippingAddress),
    totalAmount: data.totalAmount,
    notes: data.notes,
    orderItems: {
      create: data.orderItems,
    },
    status: 'PENDING',
  }

  if (session?.user?.id) {
    orderData.user = { connect: { id: session.user.id } }
  }

  return prisma.order.create({
    data: orderData,
  })
}
