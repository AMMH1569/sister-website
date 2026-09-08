import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { ImageGallery } from "@/components/image-gallery";
import { ProductCard } from "@/components/product-card";
import { QRCodeSection } from "@/components/qr-code-section";
import { formatPrice, productIndex, products } from "@/data/products";

export async function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = productIndex[slug];

  if (!product) {
    return {
      title: "Product not found | Lishou Product Information",
    };
  }

  return {
    title: `${product.name} | Lishou Product Information`,
    description: product.shortDescription,
    openGraph: {
      title: `${product.name} | Lishou Product Information`,
      description: product.shortDescription,
      type: "website",
    },
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = productIndex[slug];

  if (!product) {
    notFound();
  }

  const relatedProducts = products.filter((item) => item.slug !== product.slug).slice(0, 2);

  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-12 md:px-6 lg:px-8">
      <nav aria-label="Breadcrumb" className="mb-8 text-sm text-slate-600">
        <div className="flex flex-wrap items-center gap-2">
          <Link href="/" className="transition hover:text-slate-900">Home</Link>
          <span>/</span>
          <Link href="/products" className="transition hover:text-slate-900">Products</Link>
          <span>/</span>
          <span className="text-slate-900">{product.name}</span>
        </div>
      </nav>

      <section className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
        <ImageGallery productImage={product.productImage} name={product.name} />

        <div className="pt-2">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-500">
            {product.productType}
          </p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight text-slate-900 md:text-5xl">
            {product.name}
          </h1>

          <div className="mt-6 flex flex-wrap items-center gap-4">
            <span className="text-3xl font-semibold text-slate-900">{formatPrice(product.price)}</span>
            <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-slate-600">
              {product.capsuleQuantity} capsules
            </span>
          </div>

          <p className="mt-6 text-base leading-7 text-slate-600">{product.overview}</p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {product.productDetails.map((detail) => (
              <div key={detail.label} className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
                  {detail.label}
                </p>
                <p className="mt-2 text-sm font-medium leading-6 text-slate-800">{detail.value}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-full bg-slate-900 px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-slate-700"
            >
              Contact support
            </Link>
            <Link
              href="/products"
              className="inline-flex items-center justify-center rounded-full border border-slate-300 bg-white px-5 py-3 text-sm font-medium text-slate-700 transition-colors hover:border-slate-400"
            >
              View all products
            </Link>
          </div>
        </div>
      </section>

      <section className="mt-16 grid gap-8 lg:grid-cols-2">
        <div className="rounded-[26px] border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-2xl font-semibold tracking-tight text-slate-900">Overview</h2>
          <p className="mt-4 text-base leading-7 text-slate-600">{product.overview}</p>
        </div>

        <div className="rounded-[26px] border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-2xl font-semibold tracking-tight text-slate-900">Key effect</h2>
          <p className="mt-4 text-base leading-7 text-slate-600">{product.keyEffect}</p>
        </div>
      </section>

      <section className="mt-16 grid gap-8 lg:grid-cols-2">
        <div className="rounded-[26px] border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-2xl font-semibold tracking-tight text-slate-900">Ingredients</h2>
          <ul className="mt-5 space-y-3 text-base text-slate-600">
            {product.ingredients.map((ingredient) => (
              <li key={ingredient} className="flex items-center gap-3">
                <span className="h-2.5 w-2.5 rounded-full bg-slate-900" />
                {ingredient}
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-[26px] border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-2xl font-semibold tracking-tight text-slate-900">Benefits</h2>
          <ul className="mt-5 space-y-3 text-base text-slate-600">
            {product.benefits.map((benefit) => (
              <li key={benefit} className="flex items-center gap-3">
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
                {benefit}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mt-16 grid gap-8 lg:grid-cols-2">
        <div className="rounded-[26px] border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-2xl font-semibold tracking-tight text-slate-900">Precautions</h2>
          <p className="mt-4 text-base leading-7 text-slate-600">{product.precautions}</p>
        </div>

        <div className="rounded-[26px] border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-2xl font-semibold tracking-tight text-slate-900">Possible side effects</h2>
          <p className="mt-4 text-base leading-7 text-slate-600">{product.possibleSideEffects}</p>
        </div>
      </section>

      {product.qrCodeUrl ? (
        <div className="mt-16">
          <QRCodeSection
            title={`${product.name}`}
            subtitle="Scan this QR code to view product details, ingredients, usage information, precautions, and other product information."
            value={product.qrCodeUrl}
          />
        </div>
      ) : null}

      {product.importantInformation ? (
        <section className="mt-16 rounded-[28px] border border-amber-200 bg-amber-50 p-6">
          <h2 className="text-2xl font-semibold tracking-tight text-slate-900">Important information</h2>
          <p className="mt-4 text-base leading-7 text-slate-700">{product.importantInformation}</p>
        </section>
      ) : null}

      <section className="mt-16 rounded-[28px] border border-slate-200 bg-slate-900 p-6 text-white shadow-sm">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-300">
              Global product disclaimer
            </p>
            <p className="mt-3 text-base leading-7 text-slate-200">
              Always follow the recommended dosage and directions stated on the original product packaging.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center rounded-full bg-white px-5 py-3 text-sm font-medium text-slate-900 transition-colors hover:bg-slate-200"
          >
            Contact support
          </Link>
        </div>
      </section>

      <section className="mt-16">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-2xl font-semibold tracking-tight text-slate-900">Related products</h2>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          {relatedProducts.map((item) => (
            <ProductCard key={item.slug} product={item} />
          ))}
        </div>
      </section>
    </main>
  );
}
