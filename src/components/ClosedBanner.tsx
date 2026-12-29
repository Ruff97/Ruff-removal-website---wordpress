"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

// Holiday closure notice on the home page. It hides itself once the closure is over.
const LAST_DAY_CLOSED = new Date("2027-01-09T00:00:00-08:00");

export function ClosedBanner() {
  const pathname = usePathname();
  const [show, setShow] = useState(false);
  useEffect(() => setShow(Date.now() < LAST_DAY_CLOSED.getTime()), []);
  if (pathname !== "/" || !show) return null;
  return (
    <div role="status" className="bg-rust px-4 py-2.5 text-center text-sm font-bold text-white sm:text-base">
      Heads up: we will be closed January 4th through January 8th. We&apos;ll be back on January 9th!
    </div>
  );
}
