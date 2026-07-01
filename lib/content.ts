import type { DocPage, PageCategory } from "./types";
import { pages as rawPages } from "@/content/pages";

// Single source of truth for the ordered document set.
export const pages: DocPage[] = [...rawPages].sort((a, b) => a.order - b.order);

export function getPage(slug: string): DocPage | undefined {
  return pages.find((p) => p.slug === slug);
}

export function allSlugs(): string[] {
  return pages.map((p) => p.slug);
}

export function neighbors(slug: string): {
  prev?: DocPage;
  next?: DocPage;
} {
  const idx = pages.findIndex((p) => p.slug === slug);
  return {
    prev: idx > 0 ? pages[idx - 1] : undefined,
    next: idx >= 0 && idx < pages.length - 1 ? pages[idx + 1] : undefined,
  };
}

export const categoryOrder: PageCategory[] = [
  "commercial",
  "business",
  "product",
  "technical",
  "delivery",
  "design",
];

export function pagesByCategory(): Record<PageCategory, DocPage[]> {
  const map = {
    commercial: [],
    business: [],
    product: [],
    technical: [],
    delivery: [],
    design: [],
  } as Record<PageCategory, DocPage[]>;
  for (const p of pages) map[p.category].push(p);
  return map;
}
