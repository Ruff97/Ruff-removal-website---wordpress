import pages from "@/content/pages.json";

export type ContentBlock =
  | { type: "h2" | "h3" | "h4" | "p"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "faq"; items: { q: string; a: string; link?: { href: string; label: string } }[] }
  | { type: "nap"; lines: string[] };

export type PageContent = {
  slug: string;
  path: string;
  kind: "city" | "service" | "core";
  wpTitle: string;
  seoTitle: string;
  seoDescription: string;
  h1: string;
  lede: string;
  blocks: ContentBlock[];
  photoCredit?: string | null;
  faqs?: { q: string; a: string; link?: { href: string; label: string }; extraLinks?: { href: string; label: string }[] }[];
  city?: string;
  image?: string;
  imageAlt?: string;
};

const typedPages = pages as PageContent[];

export function getAllPages() {
  return typedPages;
}

export function getPageBySlug(slug: string) {
  return typedPages.find((page) => page.slug === slug);
}

export function getHomePage() {
  return typedPages.find((page) => page.path === "/");
}

export function getCityPages() {
  return typedPages.filter((page) => page.kind === "city");
}

export function getServicePages() {
  return typedPages.filter((page) => page.kind === "service");
}
