'use client'

import { useCartStore } from '@/store/cart'
import { Link } from '@/i18n/routing'
import Image from 'next/image'
import { useState, useEffect, useTransition } from 'react'
import { toast } from 'sonner'
import { useRouter } from 'next/navigation'
import { placeOrder } from './actions'

export default function CartPage() {
  const { items, removeItem, updateQuantity, getCartTotal, clearCart } = useCartStore()
  const [mounted, setMounted] = useState(false)
  const [isPending, startTransition] = useTransition()
  const router = useRouter()

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  const handleCheckout = () => {
    startTransition(async () => {
      // Basic checkout flow mock that saves an order
      const result = await placeOrder({
        items: items.map(i => ({ productId: i.id, quantity: i.quantity, price: i.price })),
        total: getCartTotal()
      })
      if (result.success) {
        toast.success('Order placed successfully!')
        clearCart()
        router.push('/dashboard')
      } else {
        toast.error(result.error || 'Failed to place order.')
      }
    })
  }

  return (
    <main className="min-h-[70vh] px-margin-mobile md:px-margin-desktop py-16 max-w-container-max mx-auto w-full">
      <h1 className="font-headline-md text-[36px] text-on-surface mb-12">Your Bag</h1>

      {items.length === 0 ? (
        <div className="text-center py-16 border border-outline-variant bg-surface rounded-sm">
          <p className="font-body-md text-on-surface-variant mb-6">Your bag is empty.</p>
          <Link href="/shop" className="bg-primary text-on-primary px-8 py-3 font-label-sm text-label-sm uppercase tracking-widest hover:opacity-90 transition-opacity rounded-sm inline-block">
            Continue Shopping
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-6">
            {items.map((item) => (
              <div key={item.id} className="flex gap-6 border-b border-outline-variant pb-6">
                <div className="w-24 h-32 relative bg-surface-container-low shrink-0 rounded-sm overflow-hidden">
                  <Image src={item.image} alt={item.name} fill className="object-cover" />
                </div>
                <div className="flex-grow flex flex-col justify-between">
                  <div className="flex justify-between items-start">
                    <h3 className="font-headline-md text-[20px] text-on-surface">{item.name}</h3>
                    <p className="font-body-md font-medium text-on-surface">${(item.price * item.quantity).toLocaleString()}</p>
                  </div>
                  <div className="flex justify-between items-center">
                    <div className="flex items-center border border-outline-variant rounded-sm">
                      <button 
                        onClick={() => item.quantity > 1 ? updateQuantity(item.id, item.quantity - 1) : removeItem(item.id)}
                        className="px-3 py-1 hover:bg-surface-variant transition-colors"
                      >
                        -
                      </button>
                      <span className="px-4 py-1 font-body-md border-x border-outline-variant">{item.quantity}</span>
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="px-3 py-1 hover:bg-surface-variant transition-colors"
                      >
                        +
                      </button>
                    </div>
                    <button onClick={() => removeItem(item.id)} className="text-error font-label-sm text-label-sm uppercase tracking-widest hover:opacity-70 transition-opacity">
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-surface border border-outline-variant p-8 rounded-sm h-fit">
            <h2 className="font-headline-md text-[24px] text-on-surface mb-6">Order Summary</h2>
            <div className="space-y-4 mb-8">
              <div className="flex justify-between font-body-md text-on-surface-variant">
                <span>Subtotal</span>
                <span>${getCartTotal().toLocaleString()}</span>
              </div>
              <div className="flex justify-between font-body-md text-on-surface-variant">
                <span>Shipping</span>
                <span>Calculated at checkout</span>
              </div>
              <div className="border-t border-outline-variant pt-4 flex justify-between font-headline-md text-[20px] text-on-surface">
                <span>Total</span>
                <span>${getCartTotal().toLocaleString()}</span>
              </div>
            </div>
            <button 
              onClick={handleCheckout}
              disabled={isPending}
              className="w-full bg-primary text-on-primary py-4 px-8 font-label-sm text-label-sm uppercase tracking-widest hover:opacity-90 transition-opacity luxury-button rounded-sm disabled:opacity-50"
            >
              {isPending ? 'Processing...' : 'Proceed to Checkout'}
            </button>
          </div>
        </div>
      )}
    </main>
  )
}
