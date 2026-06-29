'use client';

import { useCartStore } from '@/store/cart';
import { useRouter } from 'next/navigation';
import { useState, FormEvent } from 'react';
import { createOrder } from '@/actions/order';
import { toast } from 'sonner';

export default function CheckoutPage() {
  const router = useRouter();
  const { items, getCartTotal, clearCart } = useCartStore();
  const [loading, setLoading] = useState(false);

  const total = getCartTotal();

  if (items.length === 0) {
    return (
      <main className="w-full px-margin-mobile md:px-margin-desktop py-[64px] min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="font-headline-md text-headline-md text-on-surface mb-4">Your Bag is Empty</h1>
          <button 
            onClick={() => router.push('/shop')}
            className="border border-outline-variant text-on-surface py-4 px-8 font-label-sm text-label-sm uppercase tracking-widest hover:border-primary hover:text-primary transition-colors"
          >
            Return to Shop
          </button>
        </div>
      </main>
    );
  }

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData(e.currentTarget);
    const shippingAddress = {
      firstName: formData.get('first-name'),
      lastName: formData.get('last-name'),
      email: formData.get('email'),
      phone: formData.get('phone'),
      address: formData.get('address'),
      city: formData.get('city'),
      postalCode: formData.get('postal-code'),
    };

    try {
      await createOrder({
        shippingAddress,
        totalAmount: total,
        orderItems: items.map(item => ({
          productId: item.id,
          quantity: item.quantity,
          unitPrice: item.price,
        })),
        notes: 'Cash on Delivery',
      });

      clearCart();
      router.push('/checkout/success');
      toast.success('Order placed successfully!');
    } catch (error) {
      console.error(error);
      toast.error('Failed to place order. Please try again.');
      setLoading(false);
    }
  };

  return (
    <main className="w-full px-margin-mobile md:px-margin-desktop py-gutter md:py-[64px] min-h-screen">
      <div className="max-w-container-max mx-auto grid grid-cols-1 lg:grid-cols-12 gap-gutter lg:gap-[80px]">
        {/* Left Column: Form */}
        <div className="lg:col-span-7 flex flex-col gap-10">
          <section className="mt-8">
            <h1 className="font-headline-md text-headline-md text-on-surface mb-8">Cash on Delivery Checkout</h1>
            <p className="text-body-md text-on-surface-variant mb-8">Please provide your delivery details below. Payment will be collected securely upon delivery of your items.</p>
            
            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Contact Info */}
              <div className="bg-surface-container-lowest border border-outline-variant rounded p-6 shadow-sm">
                <h2 className="font-section-title text-section-title uppercase text-on-surface mb-6">Contact Information</h2>
                <div className="space-y-6">
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="first-name" className="block font-label-sm uppercase text-section-title text-on-surface-variant mb-2">First Name</label>
                      <input required type="text" id="first-name" name="first-name" className="block w-full border-0 border-b border-outline-variant bg-transparent py-2 px-0 text-on-surface focus:border-primary focus:ring-0 sm:text-sm transition-colors" />
                    </div>
                    <div>
                      <label htmlFor="last-name" className="block font-label-sm uppercase text-section-title text-on-surface-variant mb-2">Last Name</label>
                      <input required type="text" id="last-name" name="last-name" className="block w-full border-0 border-b border-outline-variant bg-transparent py-2 px-0 text-on-surface focus:border-primary focus:ring-0 sm:text-sm transition-colors" />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="email" className="block font-label-sm uppercase text-section-title text-on-surface-variant mb-2">Email Address</label>
                    <input required type="email" id="email" name="email" className="block w-full border-0 border-b border-outline-variant bg-transparent py-2 px-0 text-on-surface focus:border-primary focus:ring-0 sm:text-sm transition-colors" />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block font-label-sm uppercase text-section-title text-on-surface-variant mb-2">Phone Number</label>
                    <input required type="tel" id="phone" name="phone" className="block w-full border-0 border-b border-outline-variant bg-transparent py-2 px-0 text-on-surface focus:border-primary focus:ring-0 sm:text-sm transition-colors" />
                  </div>
                </div>
              </div>

              {/* Delivery Info */}
              <div className="bg-surface-container-lowest border border-outline-variant rounded p-6 shadow-sm">
                <h2 className="font-section-title text-section-title uppercase text-on-surface mb-6">Delivery Address</h2>
                <div className="space-y-6">
                  <div>
                    <label htmlFor="address" className="block font-label-sm uppercase text-section-title text-on-surface-variant mb-2">Street Address</label>
                    <input required type="text" id="address" name="address" className="block w-full border-0 border-b border-outline-variant bg-transparent py-2 px-0 text-on-surface focus:border-primary focus:ring-0 sm:text-sm transition-colors" />
                  </div>
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="city" className="block font-label-sm uppercase text-section-title text-on-surface-variant mb-2">City</label>
                      <input required type="text" id="city" name="city" className="block w-full border-0 border-b border-outline-variant bg-transparent py-2 px-0 text-on-surface focus:border-primary focus:ring-0 sm:text-sm transition-colors" />
                    </div>
                    <div>
                      <label htmlFor="postal-code" className="block font-label-sm uppercase text-section-title text-on-surface-variant mb-2">Postal Code</label>
                      <input required type="text" id="postal-code" name="postal-code" className="block w-full border-0 border-b border-outline-variant bg-transparent py-2 px-0 text-on-surface focus:border-primary focus:ring-0 sm:text-sm transition-colors" />
                    </div>
                  </div>
                </div>
              </div>

              <button 
                type="submit" 
                disabled={loading}
                className="w-full bg-primary text-on-primary py-4 px-8 font-label-sm text-label-sm uppercase tracking-widest hover:opacity-90 transition-opacity disabled:opacity-50"
              >
                {loading ? 'Processing...' : 'Confirm Order & Pay on Delivery'}
              </button>
            </form>
          </section>
        </div>

        {/* Right Column: Order Summary */}
        <div className="lg:col-span-5">
          <div className="sticky top-32 bg-surface-container-lowest border border-outline-variant rounded p-6 shadow-sm">
            <h2 className="font-section-title text-section-title uppercase text-on-surface mb-6">Order Summary</h2>
            <ul className="space-y-6 mb-6 divide-y divide-outline-variant/30">
              {items.map(item => (
                <li key={item.id} className="flex gap-4 pt-6 first:pt-0">
                  <div className="w-20 h-24 bg-surface-container-lowest relative rounded overflow-hidden shrink-0 border border-outline-variant/20">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={item.image} alt={item.name} className="object-contain w-full h-full p-2 mix-blend-multiply" />
                  </div>
                  <div className="flex-1 flex flex-col justify-center">
                    <h3 className="font-body-lg text-body-lg text-on-surface line-clamp-1">{item.name}</h3>
                    <p className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-widest mt-1">Qty: {item.quantity}</p>
                    <p className="font-body-md font-bold text-on-surface mt-2">${(item.price * item.quantity).toLocaleString()}</p>
                  </div>
                </li>
              ))}
            </ul>
            <div className="border-t border-outline-variant pt-6 space-y-4">
              <div className="flex justify-between text-body-md text-on-surface-variant">
                <span>Subtotal</span>
                <span>${total.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-body-md text-on-surface-variant">
                <span>Insured Shipping</span>
                <span>Complimentary</span>
              </div>
              <div className="flex justify-between font-headline-md text-[24px] text-on-surface pt-4">
                <span>Total</span>
                <span>${total.toLocaleString()}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}