import Image from "next/image";
import Link from "next/link";

import { ProductCard } from "@/components/product-card";
import { SectionHeading } from "@/components/section-heading";
import { products } from "@/data/products";

export default function HomePage() {
  return (
    <main>
      <section className="relative overflow-hidden bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.8),_rgba(248,250,252,0.96)_35%,_rgba(241,245,249,1)_100%)]">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-12 md:gap-12 md:px-6 md:py-16 lg:grid-cols-[1.05fr_0.95fr] lg:px-8 lg:py-24">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">
              Trusted product information
            </p>
            <div className="mt-6 max-w-2xl space-y-6 text-sm leading-7 text-slate-600 sm:text-base sm:leading-8">
              <p>
                Since 2010, Lishou has been offering dietary supplement products with three unique
                formulations: Lishou Sunflower, Lishou Pink, and Lishou Blue. Each product features
                its own combination of ingredients and product focus. Designed to complement
                different slimming, wellness, and beauty-focused preferences, Lishou products are
                distributed internationally and have reached customers in countries around the
                world.
              </p>
              <p>
                Every batch of our products is third-party tested for ingredient identity and
                manufactured in the Philippines under FDA-registered, GMP-compliant standards. We
                value transparency, product quality and customer privacy. We do not sell customer
                data or use advertising pixels, and we offer a 30-day money-back guarantee with no
                return required. Our customer support team is available Monday-Friday and aims to
                respond to inquiries within one business day.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/products"
                className="inline-flex min-h-11 items-center justify-center rounded-full bg-slate-900 px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 focus-visible:ring-offset-2"
              >
                Explore products
              </Link>
              <Link
                href="/contact"
                className="inline-flex min-h-11 items-center justify-center rounded-full border border-slate-300 bg-white px-5 py-3 text-sm font-medium text-slate-700 transition-colors hover:border-slate-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 focus-visible:ring-offset-2"
              >
                Contact us
              </Link>
            </div>
          </div>

          <div className="relative flex items-center justify-center">
            <div className="absolute inset-0 -z-10 rounded-[40px] bg-gradient-to-br from-amber-100 via-pink-100 to-sky-100 blur-2xl" />
            <div className="relative w-full max-w-md rounded-[36px] border border-white/80 bg-white/80 p-4 shadow-[0_40px_80px_-35px_rgba(15,23,42,0.35)] backdrop-blur-sm sm:p-6">
              <div className="rounded-[28px] bg-slate-50 p-4 sm:p-6">
                <div className="flex justify-between text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
                  <span>LISHOU</span>
                  <span>wellness</span>
                </div>
                <div className="mt-5 flex items-center justify-center">
                  <Image
                    src="/images/products/lishou-products-combined.png"
                    alt="LISHOU Blue Butterfly, Pink Butterfly, and Sunflower products together"
                    width={1000}
                    height={1000}
                    sizes="(min-width: 1024px) 40vw, 100vw"
                    className="h-auto w-full object-contain drop-shadow-[0_30px_40px_rgba(15,23,42,0.18)]"
                    priority
                  />
                </div>
                <div className="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
                  <div>
                    <p className="text-xs uppercase tracking-[0.18em] text-slate-500">Featured</p>
                    <p className="mt-2 text-xl font-semibold text-slate-900">LISHOU Sunflower</p>
                  </div>
                  <span className="rounded-full bg-[#f7e9a5] px-3 py-1.5 text-sm font-medium text-slate-700">
                    40 capsules
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 md:px-6 md:py-16 lg:px-8">
        <SectionHeading
          eyebrow="Featured range"
          title="Three formulations, one premium information experience"
          description="Each Lishou product has its own ingredient focus and routine, while the site stays cohesive and easy to navigate across devices."
          align="center"
        />

        <div className="mt-8 grid gap-6 md:mt-10 md:grid-cols-2 md:gap-8 xl:grid-cols-3">
          {products.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      </section>
    </main>
  );
}
