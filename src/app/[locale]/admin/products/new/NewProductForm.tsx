'use client'

import { useTransition } from 'react'
import { useRouter } from 'next/navigation'
import { toast } from 'sonner'
import { submitProductAction } from './actions'

export default function NewProductForm({ categories }: { categories: any[] }) {
  const router = useRouter()
  const [isPending, startTransition] = useTransition()

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)
    
    startTransition(async () => {
      const result = await submitProductAction(formData)
      if (result.success) {
        toast.success('Product added successfully!')
        router.push('/admin/products')
      } else {
        toast.error(result.error || 'Failed to add product')
      }
    })
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block font-label-sm text-label-sm text-on-surface-variant uppercase tracking-widest mb-2">Product Name</label>
          <input name="name" required type="text" className="w-full border border-outline-variant bg-transparent p-3 text-body-md text-on-surface focus:outline-none focus:border-primary transition-colors rounded-sm" />
        </div>
        <div>
          <label className="block font-label-sm text-label-sm text-on-surface-variant uppercase tracking-widest mb-2">Category</label>
          <select name="categoryId" required className="w-full border border-outline-variant bg-transparent p-3 text-body-md text-on-surface focus:outline-none focus:border-primary transition-colors rounded-sm cursor-pointer">
            {categories.map(c => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="block font-label-sm text-label-sm text-on-surface-variant uppercase tracking-widest mb-2">Price ($)</label>
          <input name="price" required type="number" step="0.01" className="w-full border border-outline-variant bg-transparent p-3 text-body-md text-on-surface focus:outline-none focus:border-primary transition-colors rounded-sm" />
        </div>
        <div>
          <label className="block font-label-sm text-label-sm text-on-surface-variant uppercase tracking-widest mb-2">Stock Quantity</label>
          <input name="stock" required type="number" defaultValue="0" className="w-full border border-outline-variant bg-transparent p-3 text-body-md text-on-surface focus:outline-none focus:border-primary transition-colors rounded-sm" />
        </div>
        <div>
          <label className="block font-label-sm text-label-sm text-on-surface-variant uppercase tracking-widest mb-2">Purity (e.g. 18K)</label>
          <input name="purity" required type="text" className="w-full border border-outline-variant bg-transparent p-3 text-body-md text-on-surface focus:outline-none focus:border-primary transition-colors rounded-sm" />
        </div>
        <div>
          <label className="block font-label-sm text-label-sm text-on-surface-variant uppercase tracking-widest mb-2">Weight in Grams (Optional)</label>
          <input name="weight" type="number" step="0.1" className="w-full border border-outline-variant bg-transparent p-3 text-body-md text-on-surface focus:outline-none focus:border-primary transition-colors rounded-sm" />
        </div>
      </div>
      
      <div>
        <label className="block font-label-sm text-label-sm text-on-surface-variant uppercase tracking-widest mb-2">Description</label>
        <textarea name="description" required rows={4} className="w-full border border-outline-variant bg-transparent p-3 text-body-md text-on-surface focus:outline-none focus:border-primary transition-colors rounded-sm resize-none"></textarea>
      </div>

      <div>
        <label className="block font-label-sm text-label-sm text-on-surface-variant uppercase tracking-widest mb-2">Image URLs (comma separated)</label>
        <textarea name="images" required rows={3} placeholder="https://image1.jpg, https://image2.jpg" className="w-full border border-outline-variant bg-transparent p-3 text-body-md text-on-surface focus:outline-none focus:border-primary transition-colors rounded-sm resize-none"></textarea>
      </div>

      <div className="flex gap-6">
        <label className="flex items-center gap-2 cursor-pointer">
          <input name="isActive" type="checkbox" defaultChecked className="w-4 h-4 accent-primary" />
          <span className="font-body-md text-on-surface">Active (Visible in shop)</span>
        </label>
        <label className="flex items-center gap-2 cursor-pointer">
          <input name="featured" type="checkbox" className="w-4 h-4 accent-primary" />
          <span className="font-body-md text-on-surface">Featured (Show on homepage)</span>
        </label>
      </div>

      <button disabled={isPending} type="submit" className="bg-primary text-on-primary px-8 py-3 font-label-sm text-label-sm uppercase tracking-widest hover:opacity-90 transition-opacity rounded-sm disabled:opacity-50">
        {isPending ? 'Saving...' : 'Save Product'}
      </button>
    </form>
  )
}
