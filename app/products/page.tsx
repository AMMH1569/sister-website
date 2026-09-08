import type { Metadata } from "next";

import { ProductCard } from "@/components/product-card";
import { SectionHeading } from "@/components/section-heading";
import { products } from "@/data/products";

export const metadata: Metadata = {
  title: "Products | Lishou Product Information",
  description:
    "Explore Lishou Sunflower, Pink Butterfly, and Blue Butterfly product details and formulation information.",
};

export default function ProductsPage() {
  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-12 md:px-6 md:py-16 lg:px-8">
      <SectionHeading
        eyebrow="Product range"
        title="Lishou product information"
        description="Explore the three Lishou formulations designed around different slimming, wellness, and beauty-focused routines."
        align="center"
      />

      <div className="mt-9 grid gap-6 md:mt-12 md:grid-cols-2 md:gap-8 xl:grid-cols-3">
        {products.map((product) => (
          <ProductCard key={product.slug} product={product} />
        ))}
      </div>
    </main>
  );
}
