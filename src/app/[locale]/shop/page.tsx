import { Metadata } from 'next';
import { Link } from '@/i18n/routing';

export const metadata: Metadata = {
  title: 'Shop | Fine Jewelry Collections',
  description: 'Explore Aurelia Gold\'s curated collection of ethical, high-karat gold rings, necklaces, bracelets, and earrings.',
};
import ProductCard from '@/components/ui/ProductCard';
import ShopFilters from '@/components/shop/ShopFilters';

import { getProducts } from '@/actions/product';

export default async function ShopPage({ searchParams }: { searchParams: Promise<{ [key: string]: string | string[] | undefined }> }) {
  const params = await searchParams;
  const materials = params.material ? (Array.isArray(params.material) ? params.material : [params.material]) : undefined;
  const categories = params.category ? (Array.isArray(params.category) ? params.category : [params.category]) : undefined;

  const productsData = await getProducts({ materials, categorySlugs: categories });
  const products = productsData.map(p => {
    let images = [];
    try { images = JSON.parse(p.images); } catch { images = [p.images]; }
    return {
      id: p.slug,
      name: p.name,
      price: p.price,
      imageUrl: images[0] || '',
      badge: p.featured ? 'Featured' : undefined,
      weight: p.weight ? `${p.weight}g` : undefined,
      material: p.purity || '18K Gold'
    };
  });
  const activeFilters = [...(categories || []), ...(materials || [])];
  const collectionLabel = categories?.[0]
    ? `${categories[0].replace(/-/g, ' ')} Collection`
    : 'The Collection';

  return (
    <main className="flex-grow w-full px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto py-10 md:py-16">
      {/* Breadcrumbs & Header */}
      <div className="mb-12 md:mb-16">
        <nav aria-label="Breadcrumb" className="flex text-on-surface-variant text-label-sm font-label-sm mb-6 uppercase tracking-widest">
          <ol className="inline-flex items-center space-x-2">
            <li className="inline-flex items-center">
              <Link className="hover:text-primary transition-colors" href="/">Home</Link>
            </li>
            <li>
              <div className="flex items-center">
                <span className="material-symbols-outlined text-[16px] mx-1 opacity-50">chevron_right</span>
                <Link className="hover:text-primary transition-colors" href="/shop">Shop</Link>
              </div>
            </li>
            <li>
              <div className="flex items-center">
                <span className="material-symbols-outlined text-[16px] mx-1 opacity-50">chevron_right</span>
                <span aria-current="page" className="text-primary">{collectionLabel}</span>
              </div>
            </li>
          </ol>
        </nav>
        
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-outline-variant pb-8">
          <div>
            <p className="font-section-title text-section-title text-primary uppercase tracking-widest mb-4">FINE JEWELRY</p>
            <h1 className="font-display-lg text-display-lg-mobile md:text-display-lg text-on-surface mb-3 capitalize">{collectionLabel}</h1>
            <p className="text-on-surface-variant text-body-md max-w-[620px]">A refined edit of high-karat gold pieces selected for daily wear, gifting, and heirloom value.</p>
          </div>
          <div className="flex flex-col sm:flex-row items-center gap-4">
            {/* Sort */}
            <div className="relative w-full sm:w-auto">
              <select className="appearance-none bg-transparent border-b border-outline-variant py-2 pl-0 pr-8 text-body-md font-body-md text-on-surface focus:outline-none focus:border-primary focus:ring-0 w-full sm:w-48 cursor-pointer">
                <option>Recommended</option>
                <option>Price: High to Low</option>
                <option>Price: Low to High</option>
                <option>Newest Arrivals</option>
                <option>Most Loved</option>
              </select>
              <span className="material-symbols-outlined absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none text-on-surface-variant">expand_more</span>
            </div>
          </div>
        </div>
        
        {/* Active Filters (Desktop) */}
        {activeFilters.length > 0 && (
          <div className="flex items-center gap-3 pt-6 flex-wrap">
            <span className="text-label-sm font-label-sm text-on-surface-variant uppercase tracking-widest mr-2">Selected:</span>
            {activeFilters.map(filter => (
              <span key={filter} className="inline-flex items-center gap-2 px-4 py-1.5 bg-surface-bright border border-outline-variant rounded-full text-label-sm font-label-sm text-on-surface capitalize">
                {filter.replace(/-/g, ' ')}
              </span>
            ))}
            <Link href="/shop" className="text-label-sm font-label-sm text-primary hover:text-on-surface underline underline-offset-4 transition-colors ml-2 uppercase tracking-widest">Clear All</Link>
          </div>
        )}
      </div>
      
      <div className="flex flex-col md:flex-row gap-gutter">
        {/* Sidebar Filters */}
        <ShopFilters />
        
        {/* Product Grid */}
        <div className="flex-1">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-12">
            {products.map(product => (
              <ProductCard key={product.id} {...product} />
            ))}
          </div>
          
          {/* Load More */}
          <div className="mt-16 text-center border-t border-outline-variant/30 pt-12">
            <p className="text-on-surface-variant text-label-sm font-label-sm uppercase tracking-widest mb-6">Showing {products.length} {products.length === 1 ? 'piece' : 'pieces'}</p>
            <Link href="/consultation" className="inline-flex items-center justify-center px-12 py-4 border border-outline-variant text-on-surface hover:border-primary hover:text-primary bg-transparent transition-colors duration-300 font-label-sm text-label-sm uppercase tracking-widest rounded-sm">
              Browse By Appointment
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
