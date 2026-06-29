'use client';

import { useWishlistStore } from '@/store/wishlist';
import { Link } from '@/i18n/routing';
import { useEffect, useState } from 'react';

export default function WishlistIcon() {
  const items = useWishlistStore(state => state.items);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <Link href="/wishlist" className="hover:text-primary-container transition-all hidden md:flex items-center relative">
      <span className="material-symbols-outlined text-[24px]">favorite</span>
      {mounted && items.length > 0 && (
        <span className="absolute -top-2 -right-2 bg-primary text-on-primary text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
          {items.length}
        </span>
      )}
    </Link>
  );
}
