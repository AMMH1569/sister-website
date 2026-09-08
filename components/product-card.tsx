import Link from "next/link";
import Image from "next/image";

import { formatPrice, type Product } from "@/data/products";

const accentMap = {
  sunflower: "from-[#f6d96a] via-[#f5eab7] to-[#f9ebc1] text-[#574d1a]",
  pink: "from-[#f4d2e5] via-[#f7d8e8] to-[#f5c4db] text-[#60304c]",
  blue: "from-[#dfeafc] via-[#dfeef9] to-[#d5dff8] text-[#1c3d6d]",
};

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-[0_30px_60px_-40px_rgba(15,23,42,0.28)] transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_35px_70px_-36px_rgba(15,23,42,0.35)] focus-within:ring-2 focus-within:ring-slate-900 focus-within:ring-offset-2">
      <div className="relative overflow-hidden border-b border-slate-200 bg-slate-50">
        <div className={`absolute inset-x-0 top-0 h-28 bg-gradient-to-br ${accentMap[product.accent]}`} />
        <div className="relative flex aspect-square items-center justify-center p-4 sm:p-6">
          <Image
            src={product.productImage}
            alt={`${product.name} product front and back composite image`}
            width={1000}
            height={1000}
            sizes="(min-width: 1280px) 25vw, (min-width: 768px) 33vw, 100vw"
            className="h-auto w-full max-w-[280px] object-contain drop-shadow-[0_30px_40px_rgba(15,23,42,0.18)]"
            priority={false}
          />
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="mb-4 flex items-center justify-between gap-3">
          <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-600">
            {product.capsuleQuantity} capsules
          </span>
          <span className="text-sm font-semibold text-slate-500">{formatPrice(product.price)}</span>
        </div>

        <h3 className="text-2xl font-semibold tracking-tight text-slate-900">{product.name}</h3>
        <p className="mt-3 text-sm leading-6 text-slate-600">{product.shortDescription}</p>

        <div className="mt-6 flex flex-col items-stretch gap-4 border-t border-slate-100 pt-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-slate-500">Price</p>
            <p className="mt-1 text-xl font-semibold text-slate-900">{formatPrice(product.price)}</p>
          </div>

          <Link
            href={`/products/${product.slug}`}
            className="inline-flex min-h-11 items-center justify-center rounded-full bg-slate-900 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 focus-visible:ring-offset-2 sm:min-h-0"
          >
            View Product
          </Link>
        </div>
      </div>
    </article>
  );
}
