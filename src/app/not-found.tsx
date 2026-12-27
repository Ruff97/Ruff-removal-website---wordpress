import { PageSplatter } from "@/components/CamoSplatter";
import Link from "next/link";
import { CtaButtons } from "@/components/CtaButtons";
import { ACCENT, ARROW_LINK, HEADING, PROSE } from "@/components/pricing-module/brand";

export default function NotFound() {
  return (
    <section className="dog-left">
      <PageSplatter side="left" />
      <div className="mx-auto max-w-3xl px-4 py-24 text-center lg:py-36">
        <h1 className={HEADING}>
          Page not <span className={ACCENT}>found</span>
        </h1>
        <p className={`mt-4 ${PROSE}`}>
          That page is not on the Ruff Removal Co. site. Call us or head back home.
        </p>
        <div className="mt-8 flex flex-col sm:items-center">
          <CtaButtons />
        </div>
        <Link href="/" className={`mt-6 ${ARROW_LINK}`}>
          Back to homepage <span aria-hidden="true">→</span>
        </Link>
      </div>
    </section>
  );
}
