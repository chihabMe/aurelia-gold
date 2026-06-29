'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { useCallback } from 'react';

export default function ShopFilters() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const activeMaterials = searchParams.getAll('material');
  const activeCategories = searchParams.getAll('category');

  const createQueryString = useCallback(
    (name: string, value: string, action: 'add' | 'remove') => {
      const params = new URLSearchParams(searchParams.toString());
      if (action === 'add') {
        params.append(name, value);
      } else {
        const values = params.getAll(name).filter((v) => v !== value);
        params.delete(name);
        values.forEach((v) => params.append(name, v));
      }
      return params.toString();
    },
    [searchParams]
  );

  const toggleFilter = (name: string, value: string) => {
    const isActive = searchParams.getAll(name).includes(value);
    const queryString = createQueryString(name, value, isActive ? 'remove' : 'add');
    router.push(`/shop?${queryString}`);
  };

  const materials = ['18K Yellow Gold', '18K White Gold', 'Platinum'];
  const categories = ['rings', 'necklaces', 'earrings', 'bracelets', 'collections'];

  return (
    <aside className="w-full md:w-64 shrink-0 pr-0 md:pr-8 border-r-0 md:border-r border-outline-variant/50 hidden md:block">
      <form className="space-y-8 sticky top-32 filter-scroll overflow-y-auto max-h-[calc(100vh-160px)] pr-4">
        {/* Material */}
        <div className="border-b border-outline-variant/30 pb-6">
          <h3 className="font-section-title text-section-title text-on-surface uppercase mb-4 flex justify-between items-center cursor-pointer">
            Material
            <span className="material-symbols-outlined text-[20px]">remove</span>
          </h3>
          <div className="space-y-3">
            {materials.map((mat) => (
              <label key={mat} className="flex items-center gap-3 cursor-pointer group">
                <input
                  type="checkbox"
                  checked={activeMaterials.includes(mat)}
                  onChange={() => toggleFilter('material', mat)}
                  className="w-4 h-4 border-outline-variant text-primary focus:ring-primary focus:ring-offset-background bg-transparent checked:border-primary rounded-sm transition-all"
                />
                <span className="text-body-md text-on-surface-variant group-hover:text-on-surface transition-colors">{mat}</span>
              </label>
            ))}
          </div>
        </div>
        
        {/* Jewelry Type */}
        <div className="border-b border-outline-variant/30 pb-6">
          <h3 className="font-section-title text-section-title text-on-surface uppercase mb-4 flex justify-between items-center cursor-pointer">
            Jewelry Type
            <span className="material-symbols-outlined text-[20px]">remove</span>
          </h3>
          <div className="space-y-3">
            {categories.map((cat) => (
              <label key={cat} className="flex items-center gap-3 cursor-pointer group">
                <input
                  type="checkbox"
                  checked={activeCategories.includes(cat)}
                  onChange={() => toggleFilter('category', cat)}
                  className="w-4 h-4 border-outline-variant text-primary focus:ring-primary focus:ring-offset-background bg-transparent checked:border-primary rounded-sm transition-all"
                />
                <span className="text-body-md text-on-surface-variant group-hover:text-on-surface transition-colors capitalize">{cat}</span>
              </label>
            ))}
          </div>
        </div>
      </form>
    </aside>
  );
}
