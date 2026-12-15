import type { Metadata } from "next";
import PackageIntro from "@/components/package/sections/PackageIntro";
import { fetchAPI } from "@/lib/api";
import { buildMetadata } from "@/lib/metadata";
import { site } from "@/config/site";

const TITLE = "Products That Power Production";
const INTRO =
  "Explore a wide range of industrial raw materials carefully sourced to support manufacturing processes across diverse industries.";

export function generateMetadata(): Promise<Metadata> {
  return buildMetadata("services", { title: `${TITLE} | ${site.shortName}`, description: INTRO }, "/products");
}

export default async function ProductsPage() {
  const packages = (await fetchAPI<any[]>("package")) ?? [];
  return <PackageIntro label={TITLE} title={INTRO} packages={packages} />;
}
