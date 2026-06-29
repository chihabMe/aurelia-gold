import type { Metadata } from "next";
import "../globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { NextIntlClientProvider } from 'next-intl';
import { getMessages } from 'next-intl/server';
import { Toaster } from 'sonner';

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || 'https://aureliagold.com'),
  title: {
    template: '%s | Aurelia Gold',
    default: 'Aurelia Gold | Luxury Boutique Jewelry',
  },
  description: 'Discover fine jewelry, meticulously crafted to endure as both an exquisite adornment and steadfast heirlooms for your legacy.',
  openGraph: {
    title: 'Aurelia Gold | Luxury Boutique Jewelry',
    description: 'Discover fine jewelry, meticulously crafted to endure as both an exquisite adornment and steadfast heirlooms for your legacy.',
    url: '/',
    siteName: 'Aurelia Gold',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Aurelia Gold | Luxury Boutique Jewelry',
    description: 'Discover fine jewelry, meticulously crafted to endure as both an exquisite adornment and steadfast heirlooms for your legacy.',
  },
};

export default async function RootLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;
  const dir = locale === 'ar' ? 'rtl' : 'ltr';
  const messages = await getMessages();

  return (
    <html lang={locale} dir={dir}>
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap" rel="stylesheet" />
        <link href="https://fonts.googleapis.com/css2?family=EB+Garamond:wght@400;500;600;700&family=Manrope:wght@400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className="antialiased font-body-md text-body-md overflow-x-hidden">
        <NextIntlClientProvider messages={messages}>
          <Header />
          {children}
          <Footer />
        </NextIntlClientProvider>
        <Toaster position="top-center" richColors />
      </body>
    </html>
  );
}
