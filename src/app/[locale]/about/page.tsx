export default function AboutPage() {
  return (
    <main className="w-full px-margin-mobile md:px-margin-desktop py-[64px] min-h-screen">
      <div className="max-w-3xl mx-auto text-center mb-16">
        <h1 className="font-display-lg text-display-lg-mobile md:text-display-lg text-primary tracking-tighter mb-6">Our Heritage</h1>
        <p className="font-body-lg text-body-lg text-on-surface-variant leading-relaxed">
          Founded on the principles of timeless elegance and impeccable craftsmanship, Aurelia Gold has been curating exceptional fine jewelry for discerning clients worldwide.
        </p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter max-w-container-max mx-auto mb-20">
        <div className="aspect-[4/5] bg-surface-container-lowest border border-outline-variant p-4">
           {/* eslint-disable-next-line @next/next/no-img-element */}
          <img 
            src="https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=2940&auto=format&fit=crop" 
            alt="Jewelry crafting" 
            className="w-full h-full object-cover mix-blend-multiply"
          />
        </div>
        <div className="flex flex-col justify-center px-4 md:px-12">
          <h2 className="font-headline-md text-[32px] text-on-surface mb-6">The Art of Craftsmanship</h2>
          <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed mb-6">
            Every piece in our collection is a testament to the dedication of our master jewelers. We source only the finest ethical materials, ensuring that our 18K gold and platinum pieces offer uncompromising quality that lasts generations.
          </p>
          <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
            From the initial sketch to the final polish, our process is defined by an obsessive attention to detail, creating heirlooms that transcend fleeting trends.
          </p>
        </div>
      </div>
    </main>
  );
}
