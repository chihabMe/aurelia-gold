'use client';

import { useWishlistStore } from '@/store/wishlist';
import { MouseEvent } from 'react';
import { toast } from 'sonner';

interface WishlistButtonProps {
  product: {
    id: string;
    name: string;
    price: number;
    imageUrl: string;
  };
  variant?: 'icon' | 'full';
}

export default function WishlistButton({ product, variant = 'icon' }: WishlistButtonProps) {
  const { items, addItem, removeItem, hasItem } = useWishlistStore();
  const isSaved = hasItem(product.id);

  const toggleWishlist = (e: MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (isSaved) {
      removeItem(product.id);
      toast.success('Removed from Wishlist');
    } else {
      addItem(product);
      toast.success('Saved to Wishlist');
    }
  };

  if (variant === 'full') {
    return (
      <button 
        onClick={toggleWishlist}
        className="w-full border border-outline-variant text-on-surface py-4 px-8 font-label-sm text-label-sm uppercase tracking-widest hover:border-primary hover:text-primary transition-colors rounded-sm flex items-center justify-center gap-2"
      >
        <span className="material-symbols-outlined text-[20px]" style={{ fontVariationSettings: isSaved ? "'FILL' 1" : "'FILL' 0" }}>
          favorite
        </span>
        {isSaved ? 'Remove from Wishlist' : 'Save to Wishlist'}
      </button>
    );
  }

  return (
    <button 
      onClick={toggleWishlist}
      className={`absolute bottom-4 right-4 w-10 h-10 rounded-full bg-surface-bright/80 backdrop-blur border border-outline-variant/50 flex items-center justify-center text-on-surface hover:text-primary hover:border-primary transition-all duration-300 ${isSaved ? 'opacity-100 translate-y-0 text-primary border-primary' : 'opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0'}`}
    >
      <span className="material-symbols-outlined text-[20px]" style={{ fontVariationSettings: isSaved ? "'FILL' 1" : "'FILL' 0" }}>
        favorite
      </span>
    </button>
  );
}
