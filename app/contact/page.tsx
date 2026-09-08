import type { Metadata } from "next";

import { SectionHeading } from "@/components/section-heading";

export const metadata: Metadata = {
  title: "Contact | Lishou Product Information",
  description: "Contact information for Lishou product support and inquiries.",
};

export default function ContactPage() {
  return (
    <main className="mx-auto w-full max-w-4xl px-4 py-14 md:px-6 lg:px-8">
      <SectionHeading
        eyebrow="Contact"
        title="Get in touch"
        description="Reach our customer support team for product information and general inquiries."
      />

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        <div className="rounded-[24px] border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">Call us</p>
          <a href="tel:4006488168" className="mt-4 block text-3xl font-semibold text-slate-900">
            400-6488-168
          </a>
          <p className="mt-3 text-slate-600">Monday–Friday, 9 AM–6 PM</p>
        </div>

        <div className="rounded-[24px] border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">Email us</p>
          <a href="mailto:ynha8384163@gmail.com" className="mt-4 block text-xl font-semibold text-slate-900">
            ynha8384163@gmail.com
          </a>
          <p className="mt-3 text-slate-600">Replies within 1 business day.</p>
        </div>
      </div>
    </main>
  );
}
