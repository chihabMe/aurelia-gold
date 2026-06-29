export default function TermsPage() {
  return (
    <main className="max-w-3xl mx-auto px-margin-mobile md:px-margin-desktop py-12 min-h-screen">
      <h1 className="font-display-lg text-display-lg-mobile md:text-display-lg text-primary mb-8">Terms of Service</h1>
      <div className="prose prose-stone dark:prose-invert">
        <p className="font-body-md text-body-md text-on-surface-variant mb-4">Last updated: {new Date().toLocaleDateString()}</p>
        
        <h2 className="font-headline-md text-[24px] text-on-surface mt-8 mb-4">1. Agreement to Terms</h2>
        <p className="font-body-md text-body-md text-on-surface-variant mb-6 leading-relaxed">
          These Terms of Service constitute a legally binding agreement made between you, whether personally or on behalf of an entity (“you”) and Aurelia Gold ("we," "us" or "our"), concerning your access to and use of our website as well as any other media form, media channel, mobile website or mobile application related, linked, or otherwise connected thereto (collectively, the “Site”).
        </p>

        <h2 className="font-headline-md text-[24px] text-on-surface mt-8 mb-4">2. Intellectual Property Rights</h2>
        <p className="font-body-md text-body-md text-on-surface-variant mb-6 leading-relaxed">
          Unless otherwise indicated, the Site is our proprietary property and all source code, databases, functionality, software, website designs, audio, video, text, photographs, and graphics on the Site (collectively, the “Content”) and the trademarks, service marks, and logos contained therein (the “Marks”) are owned or controlled by us or licensed to us, and are protected by copyright and trademark laws.
        </p>

        <h2 className="font-headline-md text-[24px] text-on-surface mt-8 mb-4">3. Purchases and Payment</h2>
        <p className="font-body-md text-body-md text-on-surface-variant mb-6 leading-relaxed">
          We accept Cash on Delivery and selected credit/debit cards. You agree to provide current, complete, and accurate purchase and account information for all purchases made via the Site. You further agree to promptly update account and payment information, including email address, payment method, and payment card expiration date, so that we can complete your transactions and contact you as needed.
        </p>
      </div>
    </main>
  );
}
