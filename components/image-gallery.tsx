"use client";

import Image from "next/image";

export function ImageGallery({
  productImage,
  name,
}: {
  productImage: string;
  name: string;
}) {
  return (
    <div className="rounded-[28px] border border-slate-200 bg-white p-3 shadow-[0_25px_60px_-40px_rgba(15,23,42,0.35)] md:p-5">
      <div className="rounded-[24px] border border-slate-200 bg-slate-50 p-2 md:p-4">
        <div className="flex aspect-square items-center justify-center overflow-hidden rounded-[20px] bg-gradient-to-br from-slate-50 via-white to-slate-100">
          <Image
            src={productImage}
            alt={`${name} product front and back composite image`}
            width={1000}
            height={1000}
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="h-auto w-full object-contain"
            priority
          />
        </div>
      </div>

    </div>
  );
}
