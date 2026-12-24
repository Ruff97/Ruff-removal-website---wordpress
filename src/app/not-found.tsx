import Link from "next/link";
import { CtaButtons } from "@/components/CtaButtons";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-20 text-center">
      <h1 className="font-serif text-4xl text-pine">Page not found</h1>
      <p className="mt-4 text-ink/75">
        That page is not on the Ruff Removal Co. site. Call us or head back home.
      </p>
      <div className="mt-6 flex justify-center">
        <CtaButtons />
      </div>
      <Link href="/" className="mt-6 inline-block font-semibold text-clay">
        Back to homepage
      </Link>
    </section>
  );
}
