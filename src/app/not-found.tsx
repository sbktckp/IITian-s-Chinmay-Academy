import Link from "next/link";
import { LogoOutline } from "@/components/mark/logo-outline";

export default function NotFound() {
  return (
    <section className="grid min-h-[85vh] place-items-center bg-paper px-5 pt-28 pb-20 text-center">
      <div>
        <LogoOutline className="mx-auto mb-4 h-40 w-auto text-brand-700/60" />
        <p className="hand -rotate-3 text-9xl text-flame-600">404</p>
        <h1 className="mt-2 text-3xl font-semibold text-navy-900">We could not find that page</h1>
        <p className="mt-3 text-muted">It may have moved. Try the home page or get in touch.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/" className="btn-primary">
            Go home
          </Link>
          <Link href="/contact" className="btn-outline">
            Contact us
          </Link>
        </div>
      </div>
    </section>
  );
}
