import Image from "next/image";
import QRCode from "qrcode";

export async function QRCodeSection({
  title,
  subtitle,
  value,
}: {
  title: string;
  subtitle: string;
  value: string;
}) {
  const qrCodeImage = await QRCode.toDataURL(value, {
    width: 640,
    margin: 2,
    errorCorrectionLevel: "M",
    color: {
      dark: "#0f172a",
      light: "#ffffff",
    },
  });

  return (
    <section className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-[0_25px_60px_-40px_rgba(15,23,42,0.35)]">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
            Scan for Product Information
          </p>
          <h3 className="mt-2 text-2xl font-semibold tracking-tight text-slate-900">{title}</h3>
          <p className="mt-2 max-w-md text-sm leading-6 text-slate-600">{subtitle}</p>
        </div>

        <div className="flex items-center justify-center rounded-[24px] border border-slate-200 bg-slate-50 p-4 sm:p-5">
          <Image
            src={qrCodeImage}
            alt={title}
            width={220}
            height={220}
            className="h-auto w-40 rounded-2xl border border-slate-200 bg-white p-2 sm:w-48"
            unoptimized
          />
        </div>
      </div>
    </section>
  );
}
