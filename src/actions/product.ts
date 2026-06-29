'use server'

import prisma from '@/lib/prisma'

export async function getProducts(options?: {
  categorySlugs?: string[]
  materials?: string[]
  featured?: boolean
  limit?: number
  sortBy?: 'price_asc' | 'price_desc' | 'newest' | 'recommended'
}) {
  const { categorySlugs, materials, featured, limit = 20, sortBy = 'newest' } = options || {}

  const orderBy = sortBy === 'price_asc'
    ? { price: 'asc' as const }
    : sortBy === 'price_desc'
    ? { price: 'desc' as const }
    : { createdAt: 'desc' as const }

  return prisma.product.findMany({
    where: {
      isActive: true,
      ...(featured !== undefined && { featured }),
      ...(categorySlugs && categorySlugs.length > 0 && { category: { slug: { in: categorySlugs } } }),
      ...(materials && materials.length > 0 && { purity: { in: materials } }),
    },
    include: { category: true },
    take: limit,
    orderBy,
  })
}

export async function getProductBySlug(slug: string) {
  return prisma.product.findUnique({
    where: { slug },
    include: { category: true },
  })
}

export async function getProductById(id: string) {
  return prisma.product.findUnique({
    where: { id },
    include: { category: true },
  })
}

export async function getAllProductsAdmin() {
  return prisma.product.findMany({
    include: { category: true },
    orderBy: { createdAt: 'desc' },
  })
}

export async function createProduct(data: {
  name: string
  slug: string
  description: string
  price: number
  weight?: number
  purity?: string
  stock: number
  images: string[]
  categoryId: string
  featured?: boolean
}) {
  return prisma.product.create({
    data: {
      ...data,
      images: JSON.stringify(data.images),
    },
  })
}

export async function updateProduct(
  id: string,
  data: Partial<{
    name: string
    description: string
    price: number
    weight: number
    purity: string
    stock: number
    images: string[]
    featured: boolean
    isActive: boolean
  }>
) {
  const { images, ...rest } = data
  return prisma.product.update({
    where: { id },
    data: {
      ...rest,
      ...(images !== undefined && { images: JSON.stringify(images) }),
    },
  })
}

export async function deleteProduct(id: string) {
  return prisma.product.delete({ where: { id } })
}

export async function getAllCategories() {
  return prisma.category.findMany({
    orderBy: { name: 'asc' },
  })
}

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

    return { success: true }
  } catch (error: any) {
    console.error('Failed to create product:', error)
    return { success: false, error: error.message }
  }
}
