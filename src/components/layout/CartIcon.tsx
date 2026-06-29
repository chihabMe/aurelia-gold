'use client'

import { useCartStore } from '@/store/cart'
import { Link } from '@/i18n/routing'
import { useEffect, useState } from 'react'

export default function CartIcon() {
  const items = useCartStore(state => state.items)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const itemCount = items.reduce((total, item) => total + item.quantity, 0)

  return (
    <Link href="/cart" className="hover:text-primary transition-colors flex items-center relative">
      <span className="material-symbols-outlined text-[24px]">shopping_bag</span>
      {mounted && itemCount > 0 && (
        <span className="absolute -top-2 -right-2 bg-primary text-on-primary text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
          {itemCount}
        </span>
      )}
    </Link>
  )
}
