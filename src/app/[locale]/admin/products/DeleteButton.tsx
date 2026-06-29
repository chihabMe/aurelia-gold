'use client'

import { toast } from 'sonner'

export function DeleteButton({ id }: { id: string }) {
  return (
    <button type="submit" className="text-error hover:opacity-70 transition-opacity" onClick={(e) => { 
      if (!confirm('Delete this product?')) {
        e.preventDefault() 
      } else {
        toast.success('Product deleted successfully')
      }
    }}>
      <span className="material-symbols-outlined text-[20px]">delete</span>
    </button>
  )
}

