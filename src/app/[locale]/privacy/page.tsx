export default function PrivacyPage() {
  return (
    <main className="max-w-3xl mx-auto px-margin-mobile md:px-margin-desktop py-12 min-h-screen">
      <h1 className="font-display-lg text-display-lg-mobile md:text-display-lg text-primary mb-8">Privacy Policy</h1>
      <div className="prose prose-stone dark:prose-invert">
        <p className="font-body-md text-body-md text-on-surface-variant mb-4">Last updated: {new Date().toLocaleDateString()}</p>
        
        <h2 className="font-headline-md text-[24px] text-on-surface mt-8 mb-4">1. Introduction</h2>
        <p className="font-body-md text-body-md text-on-surface-variant mb-6 leading-relaxed">
          At Aurelia Gold, we respect your privacy and are committed to protecting your personal data. This privacy policy will inform you as to how we look after your personal data when you visit our website and tell you about your privacy rights and how the law protects you.
        </p>

        <h2 className="font-headline-md text-[24px] text-on-surface mt-8 mb-4">2. The Data We Collect About You</h2>
        <p className="font-body-md text-body-md text-on-surface-variant mb-6 leading-relaxed">
          We may collect, use, store and transfer different kinds of personal data about you which we have grouped together as follows:
        </p>
        <ul className="list-disc pl-5 font-body-md text-body-md text-on-surface-variant mb-6 space-y-2">
          <li><strong>Identity Data</strong> includes first name, maiden name, last name, username or similar identifier.</li>
          <li><strong>Contact Data</strong> includes billing address, delivery address, email address and telephone numbers.</li>
          <li><strong>Financial Data</strong> includes bank account and payment card details.</li>
          <li><strong>Transaction Data</strong> includes details about payments to and from you and other details of products and services you have purchased from us.</li>
        </ul>

        <h2 className="font-headline-md text-[24px] text-on-surface mt-8 mb-4">3. Data Security</h2>
        <p className="font-body-md text-body-md text-on-surface-variant mb-6 leading-relaxed">
          We have put in place appropriate security measures to prevent your personal data from being accidentally lost, used or accessed in an unauthorised way, altered or disclosed. In addition, we limit access to your personal data to those employees, agents, contractors and other third parties who have a business need to know.
        </p>
      </div>
    </main>
  );
}
