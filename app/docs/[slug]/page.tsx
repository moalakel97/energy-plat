import { notFound } from "next/navigation";
import { allSlugs, getPage } from "@/lib/content";
import { DocumentView } from "@/components/document/DocumentView";

export function generateStaticParams() {
  return allSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = getPage(slug);
  if (!page) return { title: "Not found" };
  return {
    title: `${page.title.en} · ${page.title.ar}`,
    description: page.summary.en,
  };
}

export default async function DocPageRoute({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = getPage(slug);
  if (!page) notFound();
  return <DocumentView page={page} />;
}
