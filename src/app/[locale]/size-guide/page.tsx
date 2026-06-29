import { Link } from '@/i18n/routing';
import Image from 'next/image';

export default function SizeGuidePage() {
  return (
    <main className="max-w-container-md mx-auto px-margin-mobile md:px-margin-desktop py-16 md:py-24">
      <h1 className="font-display-lg text-display-lg-mobile md:text-display-lg text-on-surface mb-8">Ring Size Guide</h1>
      
      <div className="prose prose-p:font-body-md prose-p:text-body-md prose-p:text-on-surface-variant prose-h2:font-section-title prose-h2:text-section-title prose-h2:text-on-surface prose-h2:uppercase prose-h2:tracking-widest prose-h2:mt-12 mb-16 max-w-none">
        <p>Finding the perfect fit is essential for rings. Use our comprehensive guide to measure your ring size accurately from the comfort of your home.</p>
        
        <h2>Method 1: Measure an Existing Ring</h2>
        <p>Select a ring that fits comfortably on the exact finger you plan to wear your new Aurelia Gold piece. The engagement ring finger is typically the ring finger of the left hand.</p>
        <ol>
          <li>Find a ring that fits properly.</li>
          <li>Measure the inner diameter of the ring in millimeters.</li>
          <li>Use our conversion chart below to find your size.</li>
        </ol>

        <h2>Method 2: Measure Your Finger</h2>
        <p>Your finger size can fluctuate throughout the day based on temperature and activity. For the most accurate reading, measure your finger at the end of the day when it is slightly larger.</p>
        <ol>
          <li>Wrap a piece of string or paper around the base of your finger.</li>
          <li>Mark where the ends meet.</li>
          <li>Measure the length with a ruler in millimeters to find your circumference.</li>
          <li>Match the measurement to our size chart.</li>
        </ol>
        
        <h2>Standard Conversion Chart</h2>
        <div className="overflow-x-auto mt-8 mb-8">
          <table className="w-full text-left border-collapse min-w-[500px]">
            <thead>
              <tr className="border-b border-outline-variant">
                <th className="py-4 font-label-sm text-label-sm uppercase text-on-surface">US Size</th>
                <th className="py-4 font-label-sm text-label-sm uppercase text-on-surface">UK/Australia</th>
                <th className="py-4 font-label-sm text-label-sm uppercase text-on-surface">Europe</th>
                <th className="py-4 font-label-sm text-label-sm uppercase text-on-surface">Inside Diameter (mm)</th>
                <th className="py-4 font-label-sm text-label-sm uppercase text-on-surface">Inside Circumference (mm)</th>
              </tr>
            </thead>
            <tbody className="text-body-md text-on-surface-variant">
              <tr className="border-b border-outline-variant/30">
                <td className="py-3">5</td><td className="py-3">J 1/2</td><td className="py-3">49</td><td className="py-3">15.7</td><td className="py-3">49.3</td>
              </tr>
              <tr className="border-b border-outline-variant/30">
                <td className="py-3">6</td><td className="py-3">L 1/2</td><td className="py-3">51 3/4</td><td className="py-3">16.5</td><td className="py-3">51.9</td>
              </tr>
              <tr className="border-b border-outline-variant/30">
                <td className="py-3">7</td><td className="py-3">N 1/2</td><td className="py-3">54</td><td className="py-3">17.3</td><td className="py-3">54.4</td>
              </tr>
              <tr className="border-b border-outline-variant/30">
                <td className="py-3">8</td><td className="py-3">P 1/2</td><td className="py-3">57</td><td className="py-3">18.1</td><td className="py-3">57.0</td>
              </tr>
              <tr className="border-b border-outline-variant/30">
                <td className="py-3">9</td><td className="py-3">R 1/2</td><td className="py-3">59</td><td className="py-3">18.9</td><td className="py-3">59.5</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
      
      <div className="border-t border-outline-variant pt-8">
        <p className="text-on-surface-variant text-body-md mb-4">Still unsure about your size?</p>
        <Link href="/consultation" className="text-primary hover:text-primary-container transition-colors underline underline-offset-4">
          Request a complimentary physical ring sizer
        </Link>
      </div>
    </main>
  );
}
