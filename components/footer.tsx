import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-950 text-slate-200">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-4 py-12 md:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <Link href="/" className="text-xl font-semibold tracking-[0.12em] text-white">
              LISHOU
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-6 text-slate-400">
              Trusted product information for Lishou formulations and wellness-focused routines.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-300">
              Explore
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-400">
              <li><Link href="/" className="rounded-sm transition hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950">Home</Link></li>
              <li><Link href="/products" className="rounded-sm transition hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950">Products</Link></li>
              <li><Link href="/about" className="rounded-sm transition hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950">About</Link></li>
              <li><Link href="/faq" className="rounded-sm transition hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950">FAQ</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-300">
              Contact
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-400">
              <li>Phone: 400-6488-168</li>
              <li>Email: ynha8384163@gmail.com</li>
              <li>Monday–Friday, 9 AM–6 PM</li>
              <li>Replies within 1 business day</li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-slate-800 pt-6 text-sm text-slate-400 md:flex-row md:items-center md:justify-between">
          <p>© 2025 Lishou Product Information.</p>
          <Link href="/contact" className="rounded-sm transition hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950">
            Contact us
          </Link>
        </div>
      </div>
    </footer>
  );
}
