const { PrismaClient } = require('@prisma/client')
const { PrismaLibSql } = require('@prisma/adapter-libsql')
const bcrypt = require('bcryptjs')
const path = require('path')

const dbPath = path.resolve(process.cwd(), 'prisma/dev.db')
const adapter = new PrismaLibSql({ url: 'file:' + dbPath })
const prisma = new PrismaClient({ adapter })

async function seed() {
  console.log('🌱 Seeding database...')

  // Create admin user
  const adminHash = await bcrypt.hash('admin123', 12)
  await prisma.user.upsert({
    where: { email: 'admin@aureliagold.com' },
    update: {},
    create: {
      name: 'Admin',
      email: 'admin@aureliagold.com',
      passwordHash: adminHash,
      role: 'ADMIN',
    },
  })
  console.log('✅ Admin user: admin@aureliagold.com / admin123')

  // Create test customer
  const customerHash = await bcrypt.hash('customer123', 12)
  await prisma.user.upsert({
    where: { email: 'customer@example.com' },
    update: {},
    create: {
      name: 'Sarah Mitchell',
      email: 'customer@example.com',
      passwordHash: customerHash,
      role: 'CUSTOMER',
    },
  })
  console.log('✅ Customer user: customer@example.com / customer123')

  // Create categories
  const categories = await Promise.all([
    prisma.category.upsert({ where: { slug: 'rings' }, update: {}, create: { name: 'Rings', slug: 'rings', description: 'Exquisite gold rings' } }),
    prisma.category.upsert({ where: { slug: 'necklaces' }, update: {}, create: { name: 'Necklaces', slug: 'necklaces', description: 'Fine gold necklaces' } }),
    prisma.category.upsert({ where: { slug: 'bracelets' }, update: {}, create: { name: 'Bracelets', slug: 'bracelets', description: 'Gold bracelets and bangles' } }),
    prisma.category.upsert({ where: { slug: 'earrings' }, update: {}, create: { name: 'Earrings', slug: 'earrings', description: 'Gold earrings' } }),
    prisma.category.upsert({ where: { slug: 'collections' }, update: {}, create: { name: 'Collections', slug: 'collections', description: 'Curated sets and bridal' } }),
  ])
  console.log('✅ Categories created')

  // Create products
  const [rings, necklaces, bracelets, earrings, collections] = categories
  
  const products = [
    {
      name: 'The Sovereign Signet',
      slug: 'the-sovereign-signet',
      description: 'A bold declaration of heritage. Hand-engraved 18K gold signet ring with personalization service.',
      price: 1250,
      weight: 14.2,
      purity: '18K Yellow Gold',
      stock: 12,
      images: JSON.stringify(['https://lh3.googleusercontent.com/aida-public/AB6AXuDl88XCYfHkfd2UnWiS4D_XoJVTcsrhQTQjXvDg1k1Ct1oVrH5Od5B5egIzImi2Thg5vlcUmTNjUKRy0ggdu0zDY0zFZ93D_Ld9u-UI3HvQ2TmnWJb6R3HcApm3ofN1a7UWxDmXmvATSegncbU8eU-Lwk9S0BIf7hoarrPHb1n7sm-Rb6VYdS9NK59hvKuFXHJArz95QggaFSn8tkGzsDScqM2o0DAbIQuPt2dtvBWCIRf_9aohjBIKhoEXHjUHylV0tW5gs9ahY1vw']),
      categoryId: rings.id,
      featured: true,
    },
    {
      name: 'Lumina Diamond Chain',
      slug: 'lumina-diamond-chain',
      description: 'A delicate 18K white gold chain necklace featuring a small, emerald-cut diamond pendant.',
      price: 2800,
      weight: 8.5,
      purity: '18K White Gold',
      stock: 6,
      images: JSON.stringify(['https://lh3.googleusercontent.com/aida-public/AB6AXuDRi3mEV9XXX6pC0R_hF6kbBnMagduGb2Z5LtLke4zIAwjGynvN3nt-lvU1JOkRC6Hfm3l32I8vreOJUAU5zGm-wuBnWnuaIzZgnPtUtNbpzuLocHguICCCcAH6kmINMqgXgS0KHbbvtZ65NcTpL68sjiweeeQSniZGnTn_7Ph_6XwUuBkanzaozOUKoKnajITGPTxwF8m0Wga7FeCPEWB2462gy5nnNkoINMlXK0CW9uYae9lMJZYaDVJ-f7gusj_Q13u1PkHjr4N7']),
      categoryId: necklaces.id,
      featured: true,
    },
    {
      name: 'Etruscan Hammered Hoops',
      slug: 'etruscan-hammered-hoops',
      description: 'Heavy, textured 18K gold hoop earrings with a hand-hammered finish.',
      price: 1450,
      weight: 18.0,
      purity: '18K Yellow Gold',
      stock: 8,
      images: JSON.stringify(['https://lh3.googleusercontent.com/aida-public/AB6AXuAf9ZBG9gt03Lg0EsUasZh3ZmQ2QkGlBYvPlFkWBN6LZyYU6lYRhVTKSapNg-VFzvLipt4sH8SX76Ye7Gg73gEjxQAc5kc3Pa4FgT-8fc2NS0zi7eIkk4DbDCaOvhTGicA07lY0O52QnLUysYVKyt2bc9pBFYlBD9snIZj7l5szgDPX7Uydk5H6VqLAU5sxZToWSYVjD8qIzzNXCJBVyZRjkvK8-i9Is41aEtYi1Ql01PlEb1RCyWt6ukCRUcW69wyjZVrVcXpEXH9W']),
      categoryId: earrings.id,
      featured: false,
    },
    {
      name: 'Architect Bangle',
      slug: 'architect-bangle',
      description: 'A pristine 18K gold geometric bangle bracelet — a wearable work of art.',
      price: 3200,
      weight: 32.5,
      purity: '18K Yellow Gold',
      stock: 4,
      images: JSON.stringify(['https://lh3.googleusercontent.com/aida-public/AB6AXuCme9yDMNWoY15dVu1csyNWxoRsllhEZEUiEclTXpjWSvj-jHfA9TgQqAuazeK6xPTiJhltF-eN9hpj-qUUhoqpEvfBhFKawprMCDl-oSaj7GC2dNbEVSaBUMEYG6Yp3SkzhGfm_ZBL-W7YcFDlmX_z3MWuHntuyAnIRBNMcehehqKSL_3IN5vFRCwzkzyhrJDyK4Mm_LIy-qC-iHKDh8kbTTp_Fs_szgESN_Yv84k9e9bJS4jnc8OaxOgH9tk35QZGvZS8dQj0x8UY']),
      categoryId: bracelets.id,
      featured: false,
    },
    {
      name: 'The Heritage Bridal Set',
      slug: 'heritage-bridal-set',
      description: 'An exquisite diamond engagement ring paired with an eternity band.',
      price: 8500,
      weight: 12.0,
      purity: 'Platinum',
      stock: 2,
      images: JSON.stringify(['https://lh3.googleusercontent.com/aida-public/AB6AXuBqjeeEil4yH6x8j7Agu9FLrg9ih5t2LatTJSL4TJXyCVFSDV1apPvIx1RyPq2D1Pjl2uJ3XK1SfIkK-gFB_GHsEoT9XV7iFDoYbVRBGzPSuxTdmpC0E-RFK2M1sgXPhjOv7u-W8Fu8m955sj4fBXxUHs1jiaQ1_GM8W-Bylkn0yIs2591JDafnIyQZj0ePWMjOnuAzJz55yLP2QF09biMuIqQW6_7tbuSiQiniBKq4EQwMavAeeA5oeLQhSKCso7uJRDJRZyU7XBZI']),
      categoryId: collections.id,
      featured: true,
    }
  ]

  for (const product of products) {
    await prisma.product.upsert({
      where: { slug: product.slug },
      update: product,
      create: product,
    })
  }
  console.log(`✅ ${products.length} Products created`)

  console.log('🎉 Seeding finished.')
}

seed()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
