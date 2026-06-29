import { Link } from '@/i18n/routing';

export default function ShippingPolicyPage() {
  return (
    <main className="max-w-container-md mx-auto px-margin-mobile md:px-margin-desktop py-16 md:py-24">
      <h1 className="font-display-lg text-display-lg-mobile md:text-display-lg text-on-surface mb-8">Shipping Policy</h1>
      
      <div className="prose prose-p:font-body-md prose-p:text-body-md prose-p:text-on-surface-variant prose-h2:font-section-title prose-h2:text-section-title prose-h2:text-on-surface prose-h2:uppercase prose-h2:tracking-widest prose-h2:mt-12 mb-16 max-w-none">
        <p>At Aurelia Gold, we understand that purchasing fine jewelry is a significant investment. We handle every order with the utmost care to ensure your pieces arrive safely and securely.</p>
        
        <h2>Complimentary Insured Shipping</h2>
        <p>We are pleased to offer complimentary fully insured priority shipping on all orders over $500. Your jewelry will be shipped in discreet packaging, with no mention of "Aurelia Gold" or "Jewelry" on the outer box to ensure security.</p>
        
        <h2>Signature Required</h2>
        <p>To protect your investment, all shipments require an adult signature upon delivery. We cannot ship to P.O. Boxes. If you cannot be available to sign for your package, we can arrange to hold it at a secure local courier facility for pickup.</p>
        
        <h2>Processing Times</h2>
        <p>In-stock items are typically processed and shipped within 1-2 business days. Custom or made-to-order pieces require 3-4 weeks for creation before they are ready to ship. You will receive a tracking number via email as soon as your order leaves our boutique.</p>
        
        <h2>International Shipping</h2>
        <p>We currently ship to select international destinations. Please note that international customers are responsible for all duties, taxes, and customs fees incurred upon delivery. Delivery times vary by destination.</p>
      </div>
      
      <div className="border-t border-outline-variant pt-8">
        <p className="text-on-surface-variant text-body-md mb-4">Have questions about your shipment?</p>
        <Link href="/consultation" className="text-primary hover:text-primary-container transition-colors underline underline-offset-4">
          Contact our Concierge Team
        </Link>
      </div>
    </main>
  );
}
