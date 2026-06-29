import { Link } from '@/i18n/routing';
import Image from 'next/image';
import WishlistButton from './WishlistButton';

interface ProductCardProps {
  id: string;
  name: string;
  price: number;
  imageUrl: string;
  badge?: string;
  weight?: string;
  material?: string;
}

export default function ProductCard({ id, name, price, imageUrl, badge, weight, material }: ProductCardProps) {
  return (
    <Link href={`/product/${id}`} className="group cursor-pointer flex flex-col h-full">
      <div className="relative bg-surface-container-lowest overflow-hidden mb-5 aspect-[4/5] p-6 flex items-center justify-center border border-outline-variant/30 transition-all duration-500 group-hover:border-primary/50 group-hover:bg-surface-container-low">
        <Image 
            src={imageUrl} 
            alt={name}
            fill
            className="object-contain mix-blend-multiply transition-transform duration-700 ease-out group-hover:scale-105 p-6"
        />
        {badge && (
            <div className="absolute top-4 left-4 flex flex-col gap-2">
                <span className="bg-background/90 text-primary font-label-sm text-label-sm px-2 py-1 uppercase tracking-widest border border-primary/30 rounded-sm">
                    {badge}
                </span>
            </div>
        )}
        <div className="absolute inset-x-4 bottom-4 translate-y-3 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          <span className="block bg-on-background text-on-primary text-center py-3 font-label-sm text-label-sm uppercase tracking-widest rounded-sm">View Details</span>
        </div>
        <WishlistButton product={{ id, name, price, imageUrl }} variant="icon" />
      </div>
      <div className="flex flex-col flex-grow">
        <div className="mb-2 min-h-[64px]">
            <h2 className="font-headline-md text-[24px] leading-tight text-on-surface font-normal group-hover:text-primary transition-colors line-clamp-2">{name}</h2>
        </div>
        <div className="mt-auto flex items-end justify-between gap-4 border-t border-outline-variant/40 pt-3">
          <div className="flex items-center gap-3 text-on-surface-variant text-sm font-label-sm tracking-wide min-h-5">
              {material && <span>{material}</span>}
              {weight && material && <span className="w-1 h-1 rounded-full bg-outline-variant"></span>}
              {weight && <span>{weight}</span>}
          </div>
          <span className="font-body-md font-semibold text-on-surface whitespace-nowrap">${price.toLocaleString()}</span>
        </div>
      </div>
    </Link>
  );
}
