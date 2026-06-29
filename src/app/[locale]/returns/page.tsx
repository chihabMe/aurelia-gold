import { Link } from '@/i18n/routing';

export default function ReturnsPage() {
  return (
    <main className="max-w-container-md mx-auto px-margin-mobile md:px-margin-desktop py-16 md:py-24">
      <h1 className="font-display-lg text-display-lg-mobile md:text-display-lg text-on-surface mb-8">Return Policy</h1>
      
      <div className="prose prose-p:font-body-md prose-p:text-body-md prose-p:text-on-surface-variant prose-h2:font-section-title prose-h2:text-section-title prose-h2:text-on-surface prose-h2:uppercase prose-h2:tracking-widest prose-h2:mt-12 mb-16 max-w-none">
        <p>Your complete satisfaction is our highest priority. We want you to love your Aurelia Gold piece for a lifetime.</p>
        
        <h2>14-Day Return Window</h2>
        <p>If you are not entirely satisfied with your purchase, we accept returns and exchanges on non-custom items within 14 days of the delivery date. Items must be returned in their original, unworn condition with all security tags intact and original packaging included.</p>
        
        <h2>The Return Process</h2>
        <p>To initiate a return, please contact our concierge team. We will provide you with a pre-paid, fully insured return shipping label. For security reasons, please do not indicate "jewelry" or "Aurelia Gold" on the outside of the return package.</p>
        
        <h2>Custom & Made-to-Order Pieces</h2>
        <p>Please note that bespoke creations, engraved pieces, and made-to-order items are considered final sale and are not eligible for return or exchange. We work closely with you during the custom design process to ensure the final piece meets your exact specifications.</p>
        
        <h2>Refund Processing</h2>
        <p>Once we receive your return, our quality assurance team will inspect the item. Following a successful inspection, refunds will be processed to the original method of payment within 5-7 business days. Original shipping costs (if any) are non-refundable.</p>
      </div>
      
      <div className="border-t border-outline-variant pt-8">
        <p className="text-on-surface-variant text-body-md mb-4">Ready to initiate a return?</p>
        <Link href="/consultation" className="text-primary hover:text-primary-container transition-colors underline underline-offset-4">
          Contact our Concierge Team
        </Link>
      </div>
    </main>
  );
}
