'use client';

import { useWishlistStore } from '@/store/wishlist';
import { Link } from '@/i18n/routing';
import { useCartStore } from '@/store/cart';
import { toast } from 'sonner';

export default function WishlistPage() {
  const { items, removeItem } = useWishlistStore();
  const { addItem } = useCartStore();

  const handleAddToCart = (product: any) => {
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      quantity: 1,
      image: product.imageUrl,
    });
    toast.success('Added to cart');
  };

  return (
    <main className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-12 min-h-[70vh]">
      <div className="mb-10 text-center">
        <h1 className="font-display-lg text-display-lg-mobile md:text-display-lg text-on-surface mb-2">My Wishlist</h1>
        <p className="font-body-md text-body-md text-on-surface-variant">
          {items.length} {items.length === 1 ? 'item' : 'items'} saved
        </p>
      </div>

      {items.length === 0 ? (
        <div className="text-center py-20 bg-surface-container-lowest border border-outline-variant rounded-sm">
          <span className="material-symbols-outlined text-[48px] text-on-surface-variant mb-4">favorite_border</span>
          <p className="font-headline-md text-headline-md mb-2">Your wishlist is empty</p>
          <p className="font-body-md text-body-md text-on-surface-variant mb-8">Save your favorite pieces to view them later.</p>
          <Link href="/shop" className="bg-primary text-on-primary px-8 py-3 font-label-sm text-label-sm uppercase tracking-widest hover:opacity-90 transition-opacity rounded-sm inline-block">
            Discover Collection
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter">
          {items.map(item => (
            <div key={item.id} className="group relative bg-surface border border-outline-variant hover:border-primary transition-colors flex flex-col rounded-sm overflow-hidden">
              <button 
                onClick={() => removeItem(item.id)}
                className="absolute top-4 right-4 z-10 w-8 h-8 flex items-center justify-center bg-surface/80 backdrop-blur rounded-full hover:bg-error-container hover:text-on-error-container transition-colors"
                aria-label="Remove from wishlist"
              >
                <span className="material-symbols-outlined text-[18px]">close</span>
              </button>
              
              <Link href={`/product/${item.id}`} className="block relative aspect-[4/5] bg-surface-container-lowest overflow-hidden p-4">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img 
                  src={item.imageUrl} 
                  alt={item.name} 
                  className="w-full h-full object-contain mix-blend-multiply group-hover:scale-105 transition-transform duration-700" 
                />
              </Link>
              
              <div className="p-4 flex flex-col flex-1">
                <Link href={`/product/${item.id}`} className="flex-1">
                  <h3 className="font-body-lg text-body-lg text-on-surface line-clamp-1 mb-1">{item.name}</h3>
                  <p className="font-body-md font-bold text-on-surface">${item.price.toLocaleString()}</p>
                </Link>
                
                <button 
                  onClick={() => handleAddToCart(item)}
                  className="mt-4 w-full border border-primary text-primary py-2 font-label-sm text-label-sm uppercase tracking-widest hover:bg-primary hover:text-on-primary transition-colors rounded-sm"
                >
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}
