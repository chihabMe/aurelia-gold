import { Link } from '@/i18n/routing';
import CartIcon from './CartIcon';
import WishlistIcon from './WishlistIcon';
import LanguageSwitcher from '../ui/LanguageSwitcher';

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-outline-variant/70 bg-background/95 backdrop-blur-md">
        <div className="w-full max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
            <div className="flex items-center justify-between py-3 md:py-4">
                <Link className="font-headline-md text-[26px] md:text-[32px] leading-none tracking-[0.08em] text-primary" href="/">
                    AURELIA GOLD
                </Link>
                <nav className="hidden lg:flex items-center gap-8">
                    <Link className="font-label-sm text-label-sm uppercase tracking-widest text-on-surface-variant hover:text-primary transition-colors" href="/shop">Jewelry</Link>
                    <Link className="font-label-sm text-label-sm uppercase tracking-widest text-on-surface-variant hover:text-primary transition-colors" href="/atelier">Atelier</Link>
                    <Link className="font-label-sm text-label-sm uppercase tracking-widest text-on-surface-variant hover:text-primary transition-colors" href="/consultation">Bespoke</Link>
                    <Link className="font-label-sm text-label-sm uppercase tracking-widest text-on-surface-variant hover:text-primary transition-colors" href="/about">Maison</Link>
                    <Link className="font-label-sm text-label-sm uppercase tracking-widest text-on-surface-variant hover:text-primary transition-colors" href="/contact">Contact</Link>
                </nav>
                <div className="flex items-center gap-4 text-primary">
                    <Link href="/shop" className="hover:text-on-surface transition-colors" aria-label="Search the collection">
                        <span className="material-symbols-outlined text-[22px]">search</span>
                    </Link>
                    <WishlistIcon />
                    <CartIcon />
                    <Link href="/dashboard" className="hidden md:flex hover:text-on-surface transition-colors items-center gap-2">
                        <span className="font-label-sm text-label-sm uppercase tracking-widest">Account</span>
                    </Link>
                    <LanguageSwitcher />
                    <details className="lg:hidden relative">
                        <summary className="list-none cursor-pointer hover:text-on-surface transition-colors" aria-label="Open navigation menu">
                            <span className="material-symbols-outlined text-[24px]">menu</span>
                        </summary>
                        <nav className="absolute right-0 top-10 w-[min(88vw,320px)] border border-outline-variant bg-surface-container-lowest p-5 shadow-xl">
                            <div className="flex flex-col gap-4">
                                <Link className="font-label-sm text-label-sm uppercase tracking-widest text-on-surface hover:text-primary" href="/shop">Jewelry</Link>
                                <Link className="font-label-sm text-label-sm uppercase tracking-widest text-on-surface hover:text-primary" href="/atelier">Atelier</Link>
                                <Link className="font-label-sm text-label-sm uppercase tracking-widest text-on-surface hover:text-primary" href="/consultation">Bespoke</Link>
                                <Link className="font-label-sm text-label-sm uppercase tracking-widest text-on-surface hover:text-primary" href="/about">Maison</Link>
                                <Link className="font-label-sm text-label-sm uppercase tracking-widest text-on-surface hover:text-primary" href="/contact">Contact</Link>
                                <Link className="font-label-sm text-label-sm uppercase tracking-widest text-on-surface hover:text-primary md:hidden" href="/dashboard">Account</Link>
                            </div>
                        </nav>
                    </details>
                </div>
            </div>
        </div>
    </header>
  );
}
