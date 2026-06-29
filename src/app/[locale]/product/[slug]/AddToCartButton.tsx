'use client'

import { useCartStore } from '@/store/cart'
import { toast } from 'sonner'

interface AddToCartButtonProps {
  product: {
    id: string
    name: string
    price: number
    image: string
  }
}

export default function AddToCartButton({ product }: AddToCartButtonProps) {
  const addItem = useCartStore(state => state.addItem)

  const handleAdd = () => {
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      quantity: 1,
      image: product.image,
    })
    toast.success('Added to Bag')
  }

  return (
    <button 
      onClick={handleAdd}
      className="w-full bg-primary text-on-primary py-4 px-8 font-label-sm text-label-sm uppercase tracking-widest hover:opacity-90 transition-opacity luxury-button rounded-sm"
    >
      Add to Bag
    </button>
  )
}
