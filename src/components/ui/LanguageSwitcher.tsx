"use client";

import { usePathname, useRouter } from '@/i18n/routing';
import { useParams } from 'next/navigation';
import { ChangeEvent, useEffect, useState } from 'react';

export default function LanguageSwitcher() {
  const router = useRouter();
  const pathname = usePathname();
  const params = useParams();
  const locale = params.locale as string;
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    // User requested storing preference in localStorage
    const saved = localStorage.getItem('NEXT_LOCALE');
    if (saved && saved !== locale && ['en', 'fr', 'ar'].includes(saved)) {
      // If we land on a path that doesn't match our preference, redirect them
      document.cookie = `NEXT_LOCALE=${saved}; path=/; max-age=31536000`;
      router.replace({ pathname }, { locale: saved });
    } else if (!saved) {
      localStorage.setItem('NEXT_LOCALE', locale);
    }
  }, [locale, pathname, router]);

  const onSelectChange = (e: ChangeEvent<HTMLSelectElement>) => {
    const nextLocale = e.target.value;
    localStorage.setItem('NEXT_LOCALE', nextLocale);
    document.cookie = `NEXT_LOCALE=${nextLocale}; path=/; max-age=31536000`;
    router.replace({ pathname }, { locale: nextLocale });
  };

  if (!mounted) return null;

  return (
    <select
      defaultValue={locale}
      onChange={onSelectChange}
      className="bg-transparent border border-outline-variant text-on-surface text-sm rounded px-2 py-1 ml-4 outline-none focus:border-primary cursor-pointer"
    >
      <option value="en" className="text-black">EN</option>
      <option value="fr" className="text-black">FR</option>
      <option value="ar" className="text-black">AR</option>
    </select>
  );
}
