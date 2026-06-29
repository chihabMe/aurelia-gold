import { Link } from '@/i18n/routing';

export default function Footer() {
  return (
    <footer className="border-t border-outline-variant bg-surface-container-low py-20 md:py-section-gap">
        <div className="px-margin-desktop max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
            <div className="grid grid-cols-2 md:grid-cols-5 gap-gutter">
                <div className="col-span-2 md:col-span-1 mb-8 md:mb-0">
                    <Link className="font-headline-md text-[28px] leading-tight tracking-[0.08em] text-primary mb-6 block" href="/">AURELIA GOLD</Link>
                    <p className="font-body-md text-body-md text-on-surface-variant mb-6 text-sm">Museum-quality craftsmanship, certified gold, and private commissions.</p>
                </div>
                <div>
                    <h4 className="font-section-title text-section-title text-on-surface mb-6 uppercase tracking-widest">Shop</h4>
                    <ul className="space-y-3 font-body-md text-body-md text-on-surface-variant text-sm">
                        <li><Link className="hover:text-primary transition-colors" href="/shop?category=rings">Rings</Link></li>
                        <li><Link className="hover:text-primary transition-colors" href="/shop?category=necklaces">Necklaces</Link></li>
                        <li><Link className="hover:text-primary transition-colors" href="/shop?category=bracelets">Bracelets</Link></li>
                        <li><Link className="hover:text-primary transition-colors" href="/shop?category=earrings">Earrings</Link></li>
                    </ul>
                </div>
                <div>
                    <h4 className="font-section-title text-section-title text-on-surface mb-6 uppercase tracking-widest">Services</h4>
                    <ul className="space-y-3 font-body-md text-body-md text-on-surface-variant text-sm">
                        <li><Link className="hover:text-primary transition-colors" href="/consultation">Custom Design</Link></li>
                        <li><Link className="hover:text-primary transition-colors" href="/atelier">Atelier</Link></li>
                        <li><Link className="hover:text-primary transition-colors" href="/size-guide">Ring Size Guide</Link></li>
                        <li><Link className="hover:text-primary transition-colors" href="/contact">Private Inquiry</Link></li>
                    </ul>
                </div>
                <div>
                    <h4 className="font-section-title text-section-title text-on-surface mb-6 uppercase tracking-widest">Company</h4>
                    <ul className="space-y-3 font-body-md text-body-md text-on-surface-variant text-sm">
                        <li><Link className="hover:text-primary transition-colors" href="/about">Our Story</Link></li>
                        <li><Link className="hover:text-primary transition-colors" href="/atelier">Craftsmanship</Link></li>
                        <li><Link className="hover:text-primary transition-colors" href="/contact">Contact</Link></li>
                    </ul>
                </div>
                <div>
                    <h4 className="font-section-title text-section-title text-on-surface mb-6 uppercase tracking-widest">Legal</h4>
                    <ul className="space-y-3 font-body-md text-body-md text-on-surface-variant text-sm">
                        <li><Link className="hover:text-primary transition-colors" href="/shipping-policy">Shipping Policy</Link></li>
                        <li><Link className="hover:text-primary transition-colors" href="/returns">Returns & Exchanges</Link></li>
                        <li><Link className="hover:text-primary transition-colors" href="/privacy">Privacy Policy</Link></li>
                        <li><Link className="hover:text-primary transition-colors" href="/terms">Terms of Service</Link></li>
                    </ul>
                </div>
            </div>
            <div className="mt-16 pt-8 border-t border-outline-variant flex flex-col md:flex-row justify-between items-center">
                <p className="font-body-md text-body-md text-on-surface-variant text-sm">© 2026 Aurelia Gold International. All Rights Reserved.</p>
                <div className="flex space-x-4 mt-4 md:mt-0 text-on-surface-variant">
                    <span className="material-symbols-outlined hover:text-primary cursor-pointer">mail</span>
                </div>
            </div>
        </div>
    </footer>
  );
}
