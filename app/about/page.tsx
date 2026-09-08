import type { Metadata } from "next";

import { SectionHeading } from "@/components/section-heading";

export const metadata: Metadata = {
  title: "About | Lishou Product Information",
  description:
    "Learn about Lishou, the brand history, product focus, quality standards, and customer support information.",
};

export default function AboutPage() {
  return (
    <main className="mx-auto w-full max-w-4xl px-4 py-14 md:px-6 lg:px-8">
      <SectionHeading
        eyebrow="About Lishou"
        title="Your Source for Lishou Product Information"
        description=""
      />

      <div className="mt-10 space-y-8 text-lg leading-8 text-slate-700">
        <p>
          Since 2010, Lishou has been offering dietary supplement products with three unique
          formulations: Lishou Sunflower, Lishou Pink, and Lishou Blue. Each product features its
          own combination of ingredients and product focus. Designed to complement different
          slimming, wellness, and beauty-focused preferences, Lishou products are distributed
          internationally and have reached customers in countries around the world.
        </p>

        <p>
          Every batch of our products is third-party tested for ingredient identity and manufactured
          in the Philippines under FDA-registered, GMP-compliant standards. We value transparency,
          product quality and customer privacy. We do not sell customer data or use advertising
          pixels, and we offer a 30-day money-back guarantee with no return required. Our customer
          support team is available Monday–Friday and aims to respond to inquiries within one
          business day.
        </p>
      </div>
    </main>
  );
}
