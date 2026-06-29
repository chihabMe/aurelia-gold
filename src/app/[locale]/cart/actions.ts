'use server'

import prisma from '@/lib/prisma'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { revalidatePath } from 'next/cache'

export async function placeOrder(data: { items: { productId: string; quantity: number; price: number }[]; total: number }) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user?.id) {
      return { success: false, error: 'You must be logged in to place an order.' }
    }

    const order = await prisma.order.create({
      data: {
        userId: session.user.id,
        status: 'PENDING',
        totalAmount: data.total,
        shippingAddress: '{}', // Mock address for now
        orderItems: {
          create: data.items.map(item => ({
            productId: item.productId,
            quantity: item.quantity,
            unitPrice: item.price
          }))
        }
      }
    })

    revalidatePath('/dashboard')
    revalidatePath('/admin/orders')
    
    return { success: true, orderId: order.id }
  } catch (error: any) {
    console.error('Failed to place order:', error)
    return { success: false, error: 'Failed to process order.' }
  }
}
