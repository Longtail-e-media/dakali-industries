import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { findArticleBySlug } from "@/lib/data";
import { buildMetadata } from "@/lib/metadata";
import AboutPage from "@/components/about/AboutPage";

const SLUG = "about-us-page";

export async function generateMetadata(): Promise<Metadata> {
  const item = await findArticleBySlug(SLUG);
  return buildMetadata(
    "about",
    {
      title: item?.meta_title || item?.title,
      description: item?.meta_description ?? undefined,
      keywords: item?.meta_keywords ?? undefined,
    },
    "/about-us"
  );
}

export default async function AboutRoute() {
  const data = await findArticleBySlug(SLUG);
  if (!data) notFound();
  return <AboutPage data={data} />;
}
