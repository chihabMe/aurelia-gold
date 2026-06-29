import { Link } from '@/i18n/routing';
import { FadeIn, StaggerContainer, FadeInItem, ParallaxHero } from '@/components/ui/Animations';

export default function HomePage() {
  return (
    <main className="bg-surface-container-lowest selection:bg-primary selection:text-on-primary">
        {/* 1. Hero Section */}
        <ParallaxHero bgImage="https://lh3.googleusercontent.com/aida-public/AB6AXuDdycU6zH9iG8bTvufwnTcISfDptVs73aQRftjc0XvvIflvgPr3pmsg5kZ04h_dGHoW95wCWCgJ8eQDOvazAfIeDVHp88r2GfOfHBuSax7h5fwbu0v1tLcqpHKvPpAtFNqLi5IHyKnKp1kdDvHuB2q1HvrlaXib7J_ugdyRw2FDOiGbROVJZyMY2REaVG9YZZV9wEMvgo8jvmuWaGNwF8hzhv7cIgqn3gRsGLjGd8YCI2W8XLq1josWHuYV0jqvcM7bdbeVRvfPOYfy">
            <div className="relative z-10 flex flex-col items-center text-center px-margin-mobile md:px-margin-desktop max-w-[820px] pt-10">
                <FadeIn delay={0.1}>
                    <p className="font-section-title text-section-title text-primary-fixed tracking-[0.2em] uppercase mb-6 flex items-center gap-4">
                        <span className="w-12 h-[1px] bg-primary-fixed"></span>
                        CERTIFIED GOLD · TIMELESS CRAFT
                        <span className="w-12 h-[1px] bg-primary-fixed"></span>
                    </p>
                </FadeIn>
                <FadeIn delay={0.2}>
                    <h1 className="font-display-lg text-display-lg-mobile md:text-[72px] md:leading-[1.1] text-on-primary mb-8 drop-shadow-lg">
                        Gold Made to <span className="italic font-light">Last Generations</span>
                    </h1>
                </FadeIn>
                <FadeIn delay={0.3}>
                    <p className="font-body-lg text-[18px] text-on-primary/80 mb-12 max-w-[620px] mx-auto leading-relaxed">
                        Fine gold jewelry, private commissions, and heirloom pieces crafted with enduring value at the center.
                    </p>
                </FadeIn>
                <FadeIn delay={0.4} className="flex flex-col sm:flex-row gap-6 sm:gap-8 w-full sm:w-auto">
                    <Link className="group relative bg-primary text-on-primary px-10 py-5 rounded-none font-label-sm tracking-[0.15em] uppercase transition-all hover:bg-on-primary-container hover:shadow-[0_0_20px_rgba(212,175,55,0.3)] overflow-hidden" href="/shop">
                        <span className="relative z-10 flex items-center gap-3">
                            Explore the Collection
                            <span className="material-symbols-outlined transition-transform duration-300 group-hover:translate-x-1">arrow_right_alt</span>
                        </span>
                        <div className="absolute inset-0 h-full w-0 bg-white/20 transition-[width] duration-500 ease-out group-hover:w-full"></div>
                    </Link>
                    <Link className="group border border-primary/50 text-on-primary px-10 py-5 rounded-none font-label-sm tracking-[0.15em] uppercase hover:bg-white/5 hover:border-primary transition-all backdrop-blur-sm" href="/consultation">
                        Custom Jewelry
                    </Link>
                </FadeIn>
            </div>
        </ParallaxHero>

        {/* Features Bar */}
        <section className="relative z-20 -mt-10 mb-10 px-margin-mobile md:px-margin-desktop">
            <StaggerContainer className="max-w-container-max mx-auto bg-surface/80 backdrop-blur-xl border border-outline-variant/50 shadow-2xl rounded-sm p-8 md:p-12 grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-6 divide-y md:divide-y-0 md:divide-x divide-outline-variant/50">
                {[
                    ['Certified Origin', 'Every piece is documented for material, purity, and provenance.'],
                    ['Private Atelier', 'Bespoke work is guided by a dedicated design consultation.'],
                    ['Insured Delivery', 'High-value pieces ship with discreet, insured handling.'],
                ].map(([title, text]) => (
                    <FadeInItem key={title} className="flex flex-col items-center text-center gap-3 md:px-6 pt-6 md:pt-0 first:pt-0">
                        <span className="material-symbols-outlined text-primary text-[28px] mb-2 font-light">workspace_premium</span>
                        <h2 className="font-section-title text-[13px] uppercase tracking-[0.2em] text-on-surface">{title}</h2>
                        <p className="font-body-md text-[15px] text-on-surface-variant leading-relaxed max-w-[280px]">{text}</p>
                    </FadeInItem>
                ))}
            </StaggerContainer>
        </section>

        {/* The Maison */}
        <section className="py-24 md:py-32 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-16 lg:gap-24 items-center">
                <FadeIn delay={0.1}>
                    <div className="relative">
                        <div className="absolute -left-12 -top-12 w-32 h-32 bg-primary/10 rounded-full blur-3xl"></div>
                        <p className="font-section-title text-[12px] text-primary uppercase tracking-[0.3em] mb-6">THE MAISON</p>
                        <h2 className="font-display-lg text-[44px] md:text-[64px] leading-[1.1] text-on-surface mb-8">
                            Measured <span className="italic font-light text-primary">luxury,</span><br/> made personal.
                        </h2>
                    </div>
                </FadeIn>
                <FadeIn delay={0.3} className="space-y-8 relative before:absolute before:-left-8 lg:before:-left-12 before:top-2 before:bottom-2 before:w-[1px] before:bg-gradient-to-b before:from-primary/50 before:to-transparent">
                    <p className="font-body-lg text-[19px] leading-[1.8] text-on-surface-variant">
                        Aurelia Gold works best as a focused boutique: a curated collection, a clear custom design path, and editorial storytelling around craft, material, and long-term value.
                    </p>
                    <Link href="/atelier" className="group inline-flex items-center gap-4 font-section-title text-[13px] uppercase tracking-[0.2em] text-on-surface hover:text-primary transition-colors mt-4">
                        <span className="relative overflow-hidden">
                            Visit the atelier
                            <span className="absolute bottom-0 left-0 w-full h-[1px] bg-primary transform -translate-x-[101%] group-hover:translate-x-0 transition-transform duration-500 ease-out"></span>
                        </span>
                        <span className="material-symbols-outlined text-[20px] transition-transform duration-300 group-hover:translate-x-2">trending_flat</span>
                    </Link>
                </FadeIn>
            </div>
        </section>

        {/* 2. Shop by Category (Bento Grid) */}
        <section className="pb-24 md:pb-32 px-margin-mobile md:px-margin-desktop max-w-[1400px] mx-auto">
            <FadeIn className="text-center mb-16 md:mb-24">
                <p className="font-section-title text-[12px] text-primary uppercase tracking-[0.3em] mb-4">SHOP BY FORM</p>
                <h2 className="font-display-lg text-[40px] md:text-[52px] text-on-surface mb-6">Curated Categories</h2>
                <div className="w-16 h-[1px] bg-primary/40 mx-auto"></div>
            </FadeIn>
            <StaggerContainer className="grid grid-cols-1 md:grid-cols-4 gap-4 md:gap-6 h-auto md:h-[700px]">
                {/* Rings */}
                <FadeInItem className="md:col-span-2 md:row-span-2 relative group overflow-hidden bg-surface-container-low min-h-[400px] block rounded-sm">
                    <Link href="/shop?category=rings" className="block w-full h-full">
                        <div className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-105" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBqjeeEil4yH6x8j7Agu9FLrg9ih5t2LatTJSL4TJXyCVFSDV1apPvIx1RyPq2D1Pjl2uJ3XK1SfIkK-gFB_GHsEoT9XV7iFDoYbVRBGzPSuxTdmpC0E-RFK2M1sgXPhjOv7u-W8Fu8m955sj4fBXxUHs1jiaQ1_GM8W-Bylkn0yIs2591JDafnIyQZj0ePWMjOnuAzJz55yLP2QF09biMuIqQW6_7tbuSiQiniBKq4EQwMavAeeA5oeLQhSKCso7uJRDJRZyU7XBZI')" }}></div>
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-500"></div>
                        <div className="absolute bottom-0 left-0 p-10 w-full transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                            <h3 className="font-display-lg text-[40px] text-white mb-3">Rings</h3>
                            <div className="flex items-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                                <span className="font-section-title text-[12px] text-primary-fixed uppercase tracking-[0.2em]">Explore</span>
                                <span className="w-8 h-[1px] bg-primary-fixed"></span>
                            </div>
                        </div>
                    </Link>
                </FadeInItem>
                {/* Necklaces */}
                <FadeInItem className="md:col-span-2 relative group overflow-hidden bg-surface-container-low min-h-[300px] block rounded-sm">
                    <Link href="/shop?category=necklaces" className="block w-full h-full">
                        <div className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-105" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDQ_vTjQYAQMSMcsQQrqv83pyHsUEneeN1PDOQTe4JysdAn2jNkLA0zk72sqk7swY9zejwYXg5zGUyQ9vbLG-pSuHW6vmpvEMJXxpVQOgjRFt7aCCXbJPXasLuA5zwUhMLGHxDVHhwZUMd5if5eUWJP-gT2GDw0KDPg5NiJ-8V8lcmr_u0SaqIL7mmqfi4F_9QHPIVAIVrkq0BQMge0vfkx8QxN-yXjjDCHZRQpcHu7Lqok262N-LD4jSc0xLtm25TPuQ9TM0Y1igP1')" }}></div>
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-70 group-hover:opacity-90 transition-opacity duration-500"></div>
                        <div className="absolute bottom-0 left-0 p-8 w-full transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                            <h3 className="font-display-lg text-[32px] text-white mb-2">Necklaces</h3>
                            <span className="block font-section-title text-[11px] text-white/70 uppercase tracking-[0.2em] opacity-0 group-hover:opacity-100 transition-opacity duration-500">View Pieces</span>
                        </div>
                    </Link>
                </FadeInItem>
                {/* Bracelets */}
                <FadeInItem className="relative group overflow-hidden bg-surface-container-low min-h-[300px] block rounded-sm">
                    <Link href="/shop?category=bracelets" className="block w-full h-full">
                        <div className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-105" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCveMwU60COWF4S_oYXv_A0EPSoGfwxKL7B9_3yf_CH9rABAskLvyV3eiYOzCwjccy-dZGF5yIPd24yLlPAnsRnwx_a9wj5-4l8bkCiHPFsFIuFP8fGVt87Cs-keD1rTMBPVQobHQcVNBjPq45IrpHR-Ax25WTcEoY6CNal2fbhJr3wCKEEsz-JUWbB2kv1prGVHYx0e1nbfRDq4bwGTj4LAm6ShFsW4KiOPNp4cmip-FyPAqtWfsDc64oI23_J2ckjI4X6sL3dwyIR')" }}></div>
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-70 group-hover:opacity-90 transition-opacity duration-500"></div>
                        <div className="absolute bottom-0 left-0 p-8 w-full transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                            <h3 className="font-display-lg text-[28px] text-white mb-2">Bracelets</h3>
                        </div>
                    </Link>
                </FadeInItem>
                {/* Earrings */}
                <FadeInItem className="relative group overflow-hidden bg-surface-container-low min-h-[300px] block rounded-sm">
                    <Link href="/shop?category=earrings" className="block w-full h-full">
                        <div className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-105" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCrKFU6IoPzCztorHDQdc-LoBUgX1yKKMbdVdAwkBwyCcU4YyJ6xMXLk8Jql9qGhg8apJCSgOmIQ9IQCzacJdol7AG6RFGtXe5_EnsVdvoz_sx8iEyVNdSaSEvJf_mEfj2PinHuxvgcj9FxWTt5yUUvt4VtGHLZQIJDXNW5Dz9XWXJ0Vua3HPtnRg0DX3NcsOJHUx6mwl2QqYJJfXqVRiID2W3M3RQaPNNZ1sUM68eTbva7pYD22yggioq_EEoPWSV76ORp0Vp3-xQV')" }}></div>
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-70 group-hover:opacity-90 transition-opacity duration-500"></div>
                        <div className="absolute bottom-0 left-0 p-8 w-full transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                            <h3 className="font-display-lg text-[28px] text-white mb-2">Earrings</h3>
                        </div>
                    </Link>
                </FadeInItem>
            </StaggerContainer>
        </section>

        {/* Bespoke Service */}
        <section className="bg-on-background text-on-primary relative overflow-hidden">
            <div className="absolute top-0 right-0 w-[50%] h-full bg-gradient-to-l from-primary/10 to-transparent pointer-events-none"></div>
            <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-24 md:py-32 grid grid-cols-1 md:grid-cols-[1.2fr_0.8fr] gap-16 md:gap-24 items-center relative z-10">
                <FadeIn>
                    <p className="font-section-title text-[12px] text-primary-fixed uppercase tracking-[0.3em] mb-6 flex items-center gap-4">
                        <span className="w-8 h-[1px] bg-primary-fixed"></span> BESPOKE SERVICE
                    </p>
                    <h2 className="font-display-lg text-[44px] md:text-[64px] leading-[1.1] mb-8 font-light">
                        A private commission,<br/> from sketch to setting.
                    </h2>
                    <p className="font-body-lg text-[18px] text-white/70 max-w-[540px] mb-12 leading-relaxed font-light">
                        Guide the piece yourself: choose the occasion, material, stone language, and engraving details with a dedicated consultation.
                    </p>
                    <Link href="/consultation" className="group inline-flex items-center gap-6 bg-transparent border border-primary text-on-primary px-10 py-5 font-section-title text-[13px] tracking-[0.2em] uppercase hover:bg-primary hover:text-on-background transition-all duration-300">
                        Request Consultation
                        <span className="w-12 h-[1px] bg-primary group-hover:bg-on-background transition-colors duration-300 group-hover:w-16"></span>
                    </Link>
                </FadeIn>
                <StaggerContainer className="grid grid-cols-1 gap-6 relative before:absolute before:-left-8 before:top-4 before:bottom-4 before:w-[1px] before:bg-white/10">
                    {['Discovery appointment', 'Design proposal', 'Material confirmation', 'Craft and delivery'].map((step, index) => (
                        <FadeInItem key={step} className="group flex items-start gap-6 py-4 transition-all duration-300 hover:translate-x-2 cursor-default">
                            <span className="font-display-lg text-[24px] text-primary/60 group-hover:text-primary transition-colors mt-1">
                                {String(index + 1).padStart(2, '0')}
                            </span>
                            <div>
                                <h3 className="font-section-title text-[15px] uppercase tracking-[0.1em] text-white mb-2">{step}</h3>
                                <div className="w-0 h-[1px] bg-primary transition-[width] duration-500 ease-out group-hover:w-full"></div>
                            </div>
                        </FadeInItem>
                    ))}
                </StaggerContainer>
            </div>
        </section>
    </main>
  );
}
