'use server'

import prisma from '@/lib/prisma'
import { revalidatePath } from 'next/cache'

export async function submitProductAction(formData: FormData) {
  try {
    const name = formData.get('name') as string
    const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '')
    const price = parseFloat(formData.get('price') as string)
    const weight = parseFloat(formData.get('weight') as string)
    const stock = parseInt(formData.get('stock') as string, 10)
    const purity = formData.get('purity') as string
    const description = formData.get('description') as string
    const categoryId = formData.get('categoryId') as string
    const imagesRaw = formData.get('images') as string

    let images: string[] = []
    if (imagesRaw) {
      images = imagesRaw.split(',').map(s => s.trim())
    }

    await prisma.product.create({
      data: {
        name,
        slug,
        price,
        weight: isNaN(weight) ? null : weight,
        stock: isNaN(stock) ? 0 : stock,
        purity,
        description,
        categoryId,
        images: JSON.stringify(images),
        featured: formData.get('featured') === 'on',
        isActive: formData.get('isActive') === 'on',
      }
    })

    revalidatePath('/admin/products')
    revalidatePath('/shop')
    
    return { success: true }
  } catch (error: any) {
    console.error('Failed to create product:', error)
    return { success: false, error: error.message || 'Failed to create product' }
  }
}
