import type { Metadata } from "next";
import { Figtree } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { JsonLd } from "@/components/JsonLd";
import { ClosedBanner } from "@/components/ClosedBanner";
import { MobileCta } from "@/components/MobileCta";
import { ScrollToTop } from "@/components/ScrollToTop";
import { localBusinessJsonLd } from "@/lib/schema";
import { SITE } from "@/lib/site";
import "./globals.css";

const figtree = Figtree({
  subsets: ["latin"],
  variable: "--font-figtree",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "Junk Removal in Bothell, WA | Ruff Removal Co",
    template: "%s",
  },
  description: SITE.description,
  applicationName: SITE.name,
  icons: {
    icon: "/icon.png",
    apple: "/apple-icon.png",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: SITE.name,
    title: "Junk Removal in Bothell, WA | Ruff Removal Co",
    description: SITE.description,
    url: SITE.url,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${figtree.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-white text-ink">
        <JsonLd data={localBusinessJsonLd()} />
        <ScrollToTop />
        <ClosedBanner />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <MobileCta />
      </body>
    </html>
  );
}
