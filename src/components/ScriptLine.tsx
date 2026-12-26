import { Yellowtail } from "next/font/google";
import type { ReactNode } from "react";

const script = Yellowtail({ weight: "400", subsets: ["latin"], variable: "--font-yellowtail" });

/** Brush lettering, for one short line over a headline. Set the size and color with className. */
export function ScriptLine({
  as: Tag = "p",
  className = "",
  children,
}: {
  as?: "p" | "h2";
  className?: string;
  children: ReactNode;
}) {
  return <Tag className={`${script.variable} font-script ${className}`}>{children}</Tag>;
}
