import { Link } from '@/i18n/routing';

export default function CheckoutSuccessPage() {
  return (
    <main className="w-full px-margin-mobile md:px-margin-desktop py-[64px] min-h-[70vh] flex flex-col items-center justify-center text-center">
      <span className="material-symbols-outlined text-[64px] text-primary mb-8" style={{ fontVariationSettings: "'FILL' 1" }}>
        check_circle
      </span>
      <h1 className="font-display-lg text-display-lg text-on-surface mb-4">Order Confirmed</h1>
      <p className="font-body-md text-body-md text-on-surface-variant max-w-lg mx-auto mb-12 leading-relaxed">
        Thank you for choosing Aurelia Gold. Your order has been successfully placed. 
        Our concierge team will contact you shortly via email or phone to confirm the delivery schedule. Payment will be collected securely upon delivery.
      </p>
      <Link 
        href="/shop"
        className="border border-outline-variant text-on-surface py-4 px-8 font-label-sm text-label-sm uppercase tracking-widest hover:border-primary hover:text-primary transition-colors"
      >
        Continue Shopping
      </Link>
    </main>
  );
}
