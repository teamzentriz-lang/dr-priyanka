import { notFound } from "next/navigation";
import SEOPageRenderer from "@/components/seo/SEOPageRenderer";

export const dynamic = "force-dynamic";

async function getSEOPage(slugSegments) {
  const baseUrl = process.env.ZENTRIX_API_URL?.replace(/\/+$/, "");
  if (!baseUrl) throw new Error("ZENTRIX_API_URL is not configured");
  const slug = slugSegments.map((segment) => encodeURIComponent(segment)).join("/");
  const response = await fetch(`${baseUrl}/api/seo/priyanka/${slug}`, { cache: "no-store" });
  if (response.status === 404) notFound();
  if (!response.ok) throw new Error(`Zentrix SEO API request failed (${response.status})`);
  const { page } = await response.json();
  if (!page?.data) notFound();
  return page;
}


function metadataFor(page) {
  const data = page.data ?? {};
  const meta = data.metadata ?? data.meta ?? {};
  const title = meta.title ?? data.metaTitle ?? data.meta_title ?? data.title;
  const description = meta.description ?? data.metaDescription ?? data.meta_description ?? data.description;
  const canonical = meta.canonicalUrl ?? meta.canonical_url ?? data.canonicalUrl ?? data.canonical_url ?? page.canonicalUrl;
  return {
    ...(title ? { title } : {}),
    ...(description ? { description } : {}),
    ...(canonical ? { alternates: { canonical } } : {}),
  };
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  return metadataFor(await getSEOPage(slug));
}

export default async function SEOPage({ params }) {
  const { slug } = await params;
  return <SEOPageRenderer page={await getSEOPage(slug)} />;
}
