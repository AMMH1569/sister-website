import type { Metadata } from "next";

import { SectionHeading } from "@/components/section-heading";
import { faqItems } from "@/data/faq";

export const metadata: Metadata = {
  title: "FAQ | Lishou Product Information",
  description: "Frequently asked questions about Lishou formulations, product format, and support information.",
};

export default function FaqPage() {
  return (
    <main className="mx-auto w-full max-w-4xl px-4 py-14 md:px-6 lg:px-8">
      <SectionHeading
        eyebrow="FAQ"
        title="Common questions"
        description="Helpful product and support information for visitors exploring the Lishou range."
      />

      <div className="mt-10 space-y-4">
        {faqItems.map((item) => (
          <div key={item.question} className="rounded-[22px] border border-slate-200 bg-white p-6 shadow-sm">
            <h3 className="text-xl font-semibold text-slate-900">{item.question}</h3>
            <p className="mt-3 whitespace-pre-line text-base leading-7 text-slate-600">{item.answer}</p>
          </div>
        ))}
      </div>
    </main>
  );
}
