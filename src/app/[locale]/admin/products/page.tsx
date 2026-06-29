import { getAllProductsAdmin, deleteProduct } from '@/actions/product'
import { Link } from '@/i18n/routing'
import Image from 'next/image'
import { revalidatePath } from 'next/cache'
import { DeleteButton } from './DeleteButton'

async function deleteAction(id: string) {
  'use server'
  await deleteProduct(id)
  revalidatePath('/admin/products')
}

export default async function AdminProductsPage() {
  const products = await getAllProductsAdmin()

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="font-headline-md text-[32px] text-on-surface">Products</h1>
          <p className="text-on-surface-variant font-body-md">{products.length} products in the catalogue</p>
        </div>
        <Link
          href="/admin/products/new"
          className="flex items-center gap-2 bg-primary text-on-primary px-6 py-3 font-label-sm text-label-sm uppercase tracking-widest hover:opacity-90 transition-opacity rounded-sm"
        >
          <span className="material-symbols-outlined text-[20px]">add</span>
          Add Product
        </Link>
      </div>

      <div className="bg-surface border border-outline-variant rounded-sm overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-outline-variant bg-surface-container-low text-on-surface-variant font-label-sm text-label-sm uppercase tracking-widest">
              <th className="text-left p-4">Product</th>
              <th className="text-left p-4">Category</th>
              <th className="text-left p-4">Price</th>
              <th className="text-left p-4">Stock</th>
              <th className="text-left p-4">Status</th>
              <th className="text-left p-4">Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.length === 0 ? (
              <tr>
                <td colSpan={6} className="text-center py-12 text-on-surface-variant">
                  No products yet. <Link href="/admin/products/new" className="text-primary underline">Add your first product</Link>
                </td>
              </tr>
            ) : (
              products.map(product => {
                const images = (() => { try { return JSON.parse(product.images) } catch { return [product.images] } })()
                return (
                  <tr key={product.id} className="border-b border-outline-variant/30 hover:bg-surface-container transition-colors">
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 relative bg-surface-container-low rounded-sm overflow-hidden shrink-0">
                          {images[0] && (
                            <Image src={images[0]} alt={product.name} fill className="object-cover" />
                          )}
                        </div>
                        <div>
                          <p className="font-medium text-on-surface text-sm">{product.name}</p>
                          <p className="text-on-surface-variant text-xs">{product.purity}</p>
                        </div>
                      </div>
                    </td>
                    <td className="p-4 text-on-surface-variant text-sm">{product.category.name}</td>
                    <td className="p-4 font-medium text-on-surface text-sm">${product.price.toLocaleString()}</td>
                    <td className="p-4 text-sm">
                      <span className={product.stock > 0 ? 'text-on-surface' : 'text-error'}>
                        {product.stock}
                      </span>
                    </td>
                    <td className="p-4">
                      <span className={`px-2 py-1 rounded-full text-xs font-label-sm ${product.isActive ? 'bg-secondary-fixed text-on-secondary-fixed' : 'bg-surface-container text-on-surface-variant'}`}>
                        {product.isActive ? 'Active' : 'Hidden'}
                      </span>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <Link href={`/admin/products/${product.id}/edit`} className="text-primary hover:opacity-70 transition-opacity">
                          <span className="material-symbols-outlined text-[20px]">edit</span>
                        </Link>
                        <form action={deleteAction.bind(null, product.id)}>
                          <DeleteButton id={product.id} />
                        </form>
                      </div>
                    </td>
                  </tr>
                )
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
