import Image from 'next/image';
import { Link } from '@/i18n/routing';
import { Metadata } from 'next';
import { getProductBySlug } from '@/actions/product';
import { notFound } from 'next/navigation';
import AddToCartButton from './AddToCartButton';
import WishlistButton from '@/components/ui/WishlistButton';

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  
  if (!product) {
    return { title: 'Product Not Found' };
  }

  const images = (() => {
    try {
      return JSON.parse(product.images);
    } catch {
      return [product.images];
    }
  })();

  return {
    title: product.name,
    description: product.description,
    openGraph: {
      title: product.name,
      description: product.description,
      images: images.map((url: string) => ({ url })),
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: product.name,
      description: product.description,
      images: images,
    }
  };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const productData = await getProductBySlug(slug);
  
  if (!productData) {
    notFound();
  }

  let parsedImages: string[] = [];
  try {
    parsedImages = JSON.parse(productData.images);
  } catch {
    parsedImages = [productData.images];
  }

  const product = {
    id: productData.id,
    ref: `REF. ${productData.id.slice(-8).toUpperCase()}`,
    name: productData.name,
    purity: productData.purity,
    weight: productData.weight ? `${productData.weight}g` : null,
    price: productData.price,
    rating: 5.0, // Mocked rating
    reviewCount: 12, // Mocked review count
    description: productData.description,
    images: parsedImages,
    details: [
      { label: 'Material', value: productData.purity },
      { label: 'Category', value: productData.category?.name },
      ...(productData.weight ? [{ label: 'Weight', value: `${productData.weight} grams` }] : []),
    ],
    stock: productData.stock,
  };

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org/",
            "@type": "Product",
            name: product.name,
            image: product.images,
            description: product.description,
            sku: product.ref,
            offers: {
              "@type": "Offer",
              url: `${process.env.NEXT_PUBLIC_APP_URL || 'https://aureliagold.com'}/product/${slug}`,
              priceCurrency: "USD",
              price: product.price,
              availability: product.stock > 0 ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
            }
          })
        }}
      />
      <section className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-12 md:py-16">
        {/* Breadcrumbs */}
        <nav aria-label="Breadcrumb" className="flex text-on-surface-variant font-label-sm text-label-sm uppercase tracking-widest mb-8">
          <ol className="inline-flex items-center space-x-2">
            <li><Link className="hover:text-primary transition-colors" href="/">Home</Link></li>
            <li><div className="flex items-center"><span className="material-symbols-outlined text-[16px] mx-1">chevron_right</span><Link className="hover:text-primary transition-colors" href="/shop">Shop</Link></div></li>
            <li><div className="flex items-center"><span className="material-symbols-outlined text-[16px] mx-1">chevron_right</span><span className="text-on-surface">{product.name}</span></div></li>
          </ol>
        </nav>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter">
          {/* Gallery */}
          <div className="col-span-1 md:col-span-7 flex flex-col gap-unit">
            <div className="w-full aspect-[4/5] md:h-[700px] bg-surface-container-lowest overflow-hidden relative">
              <Image
                src={product.images[0] || ''}
                alt={product.name}
                fill
                className="object-contain mix-blend-multiply p-8 transition-transform duration-700 hover:scale-105"
              />
            </div>
            <div className="grid grid-cols-2 gap-unit">
              {product.images.slice(1).map((img, i) => (
                <div key={i} className="aspect-square bg-surface-container-lowest overflow-hidden relative group">
                  <Image src={img} alt={`${product.name} view ${i + 2}`} fill className="object-contain mix-blend-multiply p-4 transition-transform duration-700 hover:scale-105" />
                </div>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="col-span-1 md:col-span-5">
            <div className="sticky top-[100px] flex flex-col pt-8 md:pt-0">
              {/* Meta */}
              <div className="flex justify-between items-start mb-4">
                <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-widest">{product.ref}</span>
                <div className="flex items-center gap-1 text-primary">
                  <span className="material-symbols-outlined text-[16px]" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
                  <span className="material-symbols-outlined text-[16px]" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
                  <span className="material-symbols-outlined text-[16px]" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
                  <span className="material-symbols-outlined text-[16px]" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
                  <span className="material-symbols-outlined text-[16px]">star_half</span>
                  <a href="#reviews" className="ml-2 font-label-sm text-label-sm text-on-surface-variant hover:text-primary transition-colors underline underline-offset-4">({product.reviewCount})</a>
                </div>
              </div>

              <h1 className="font-display-lg text-display-lg-mobile md:text-headline-md text-on-surface mb-6 leading-tight">{product.name}</h1>

              <div className="flex items-center gap-6 mb-8 text-on-surface-variant font-body-md text-body-md">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-[20px]">diamond</span>
                  <span>{product.purity}</span>
                </div>
                {product.weight && (
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-[20px]">scale</span>
                    <span>{product.weight}</span>
                  </div>
                )}
              </div>

              {/* Price */}
              <div className="flex items-baseline gap-4 mb-8 pb-8 border-b border-outline-variant">
                <span className="font-display-lg text-[40px] text-on-surface">${product.price.toLocaleString()}</span>
                <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-widest">Excl. Tax</span>
              </div>

              <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed mb-8">{product.description}</p>

              {/* Stock */}
              {product.stock <= 5 && (
                <div className="flex items-center gap-2 mb-6 text-error font-label-sm text-label-sm uppercase tracking-widest">
                  <span className="material-symbols-outlined text-[16px]">info</span>
                  <span>Only {product.stock} left in stock</span>
                </div>
              )}

              {/* Actions */}
              <div className="flex flex-col gap-4 mb-10">
                <AddToCartButton product={{ id: product.id, name: product.name, price: product.price, image: product.images[0] || '' }} />
                <WishlistButton product={{ id: product.id, name: product.name, price: product.price, imageUrl: product.images[0] || '' }} variant="full" />
              </div>

              {/* Details Accordion */}
              <div className="border-t border-outline-variant">
                <h3 className="font-section-title text-section-title text-on-surface uppercase tracking-widest py-4">Product Details</h3>
                <dl className="space-y-3 pb-6 border-b border-outline-variant">
                  {product.details.map(d => (
                    <div key={d.label} className="flex justify-between text-body-md">
                      <dt className="text-on-surface-variant">{d.label}</dt>
                      <dd className="text-on-surface font-medium">{d.value}</dd>
                    </div>
                  ))}
                </dl>
                <div className="py-4 flex items-center gap-2 text-on-surface-variant text-body-md">
                  <span className="material-symbols-outlined text-[20px]">local_shipping</span>
                  <span>Free insured delivery on orders over $500</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}