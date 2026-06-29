import React from 'react';

export const metadata = {
  title: 'Contact & Concierge | Aurelia Gold',
  description: 'Inquire about bespoke commissions or schedule a private viewing.',
};

export default function ContactPage() {
  return (
    <div className="bg-surface text-on-surface py-section-gap px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto">
      {/* Header Section */}
      <div className="text-center mb-24 max-w-2xl mx-auto">
        <h1 className="font-display-lg-mobile md:font-display-lg text-display-lg-mobile md:text-display-lg mb-6 text-on-surface italic">Concierge</h1>
        <p className="font-body-lg text-body-lg text-secondary leading-relaxed">
          Whether seeking a private viewing in our flagships or inquiring about our atelier services, our concierge team is dedicated to providing an experience as enduring as our jewelry.
        </p>
      </div>

      {/* Main Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-start">
        {/* Left Column: Flagships & Locations */}
        <div className="lg:col-span-5 space-y-16">
          {/* Mayfair Flagship */}
          <section>
            <div className="mb-8 overflow-hidden group">
              <div 
                className="w-full aspect-[16/9] grayscale hover:grayscale-0 transition-all duration-700 ease-out bg-cover bg-center" 
                style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAWOko3lWRtvHlihskmb_fXgq1poci6EsqGki1UpWNPXaC0gJFRGbyj-7lGFX61FFFyzaeO5Y4h0XrnGYkIVhYRajOIlvvyzkqGQ8tcbo2rj10gitYApUqngWgZ4jPGa8lDa7xzcIiDrdrOHCE4luiOe2XTM8VLk46Tc3-JIWx2-dc2blHfO7ZvWExUzYRKgoOnVsSKxoOfZP_S6g7KOCOOrW7eemldMNCnDgOqLvyEExjN70JnwGZPX5DeZYbj7qreM_WCIvY7-qAP')" }}
              ></div>
            </div>
            <h2 className="font-label-caps text-label-caps text-primary mb-4 uppercase">London Flagship</h2>
            <h3 className="font-headline-sm text-headline-sm mb-4">Mayfair House</h3>
            <address className="not-italic font-body-md text-body-md text-secondary space-y-2 mb-6">
              <p>12 Bruton Street, Mayfair</p>
              <p>London W1J 6QA, United Kingdom</p>
              <p className="pt-4">+44 (0) 20 7946 0123</p>
              <p>concierge.london@aureliagold.com</p>
            </address>
          </section>

          <hr className="border-outline-variant/30"/>

          {/* Paris Flagship */}
          <section>
            <div className="mb-8 overflow-hidden group">
              <div 
                className="w-full aspect-[16/9] grayscale hover:grayscale-0 transition-all duration-700 ease-out bg-cover bg-center" 
                style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDQrNqXRhEcIuim0bDN5gNpkVC8tJFOxsdPPeUeVlBitE_2JPm4v6Wcr9QjRfZ0LKMnw2Yf2ew9pyezuRbUdmrhW6_Q1p6NVFKJYFHu_KZtvU7GoQIzgi4-5r8t1vkfEJDoWBEdFDRjeaflxJp-LYv9OMgv4QTdZJ2MOziSZcoMWfHPUYslPyw3TB6mzgsQ3kscrBpkUFWs_j-apgSl1INlpLQBgoh_CVWLafWYiQxWf-YnGCu1O1muFaOcgxgJsiZeHfrDd8VeMSRo')" }}
              ></div>
            </div>
            <h2 className="font-label-caps text-label-caps text-primary mb-4 uppercase">Paris Atelier</h2>
            <h3 className="font-headline-sm text-headline-sm mb-4">Place Vendôme</h3>
            <address className="not-italic font-body-md text-body-md text-secondary space-y-2 mb-6">
              <p>26 Place Vendôme</p>
              <p>75001 Paris, France</p>
              <p className="pt-4">+33 (0) 1 42 61 58 12</p>
              <p>concierge.paris@aureliagold.com</p>
            </address>
          </section>
        </div>

        {/* Right Column: Inquiry Form */}
        <div className="lg:col-start-7 lg:col-span-6 bg-surface-container-low p-8 md:p-16">
          <h3 className="font-headline-md text-headline-md mb-8">Personal Inquiry</h3>
          <form className="space-y-10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="flex flex-col">
                <label className="font-label-caps text-label-caps mb-2 text-secondary uppercase" htmlFor="name">Full Name</label>
                <input className="bg-transparent border-t-0 border-x-0 border-b border-outline-variant py-2 px-0 focus:ring-0 placeholder:text-secondary/30 font-body-md" id="name" name="name" placeholder="Evelyn Thorne" type="text" />
              </div>
              <div className="flex flex-col">
                <label className="font-label-caps text-label-caps mb-2 text-secondary uppercase" htmlFor="email">Email Address</label>
                <input className="bg-transparent border-t-0 border-x-0 border-b border-outline-variant py-2 px-0 focus:ring-0 placeholder:text-secondary/30 font-body-md" id="email" name="email" placeholder="evelyn@example.com" type="email" />
              </div>
            </div>

            <div className="flex flex-col">
              <label className="font-label-caps text-label-caps mb-4 text-secondary uppercase">Nature of Inquiry</label>
              <div className="flex flex-wrap gap-4">
                <label className="cursor-pointer group">
                  <input className="hidden peer" name="inquiry_type" type="radio" value="viewing" defaultChecked />
                  <div className="px-6 py-3 border border-outline-variant text-label-caps font-label-caps peer-checked:bg-on-surface peer-checked:text-surface transition-all uppercase">Private Viewing</div>
                </label>
                <label className="cursor-pointer group">
                  <input className="hidden peer" name="inquiry_type" type="radio" value="bespoke" />
                  <div className="px-6 py-3 border border-outline-variant text-label-caps font-label-caps peer-checked:bg-on-surface peer-checked:text-surface transition-all uppercase">Bespoke Commission</div>
                </label>
                <label className="cursor-pointer group">
                  <input className="hidden peer" name="inquiry_type" type="radio" value="service" />
                  <div className="px-6 py-3 border border-outline-variant text-label-caps font-label-caps peer-checked:bg-on-surface peer-checked:text-surface transition-all uppercase">After-Sales Service</div>
                </label>
              </div>
            </div>

            <div className="flex flex-col">
              <label className="font-label-caps text-label-caps mb-2 text-secondary uppercase" htmlFor="location">Preferred Location</label>
              <select className="bg-transparent border-t-0 border-x-0 border-b border-outline-variant py-2 px-0 focus:ring-0 font-body-md appearance-none" id="location" name="location">
                <option value="london">London (Mayfair)</option>
                <option value="paris">Paris (Place Vendôme)</option>
                <option value="digital">Digital Appointment</option>
              </select>
            </div>

            <div className="flex flex-col">
              <label className="font-label-caps text-label-caps mb-2 text-secondary uppercase" htmlFor="message">Message / Special Requirements</label>
              <textarea className="bg-transparent border-t-0 border-x-0 border-b border-outline-variant py-2 px-0 focus:ring-0 placeholder:text-secondary/30 font-body-md resize-none" id="message" name="message" placeholder="How can our concierge assist you?" rows={4}></textarea>
            </div>

            <div className="pt-6">
              <button className="w-full bg-on-surface text-surface py-5 px-8 font-label-caps text-label-caps tracking-[0.2em] uppercase hover:bg-primary transition-colors duration-300" type="submit">
                Submit Inquiry
              </button>
              <p className="mt-6 font-label-caps text-[10px] text-secondary text-center leading-relaxed uppercase">
                By submitting this form, you agree to our Privacy Policy and consent to AURELIA GOLD contacting you regarding your inquiry.
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
