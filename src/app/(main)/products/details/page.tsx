import type { Metadata } from "next";
import ProductList from "@/components/package/sections/ProductList";
import { fetchAPI } from "@/lib/api";
import { buildMetadata } from "@/lib/metadata";
import { site } from "@/config/site";
import type { PackageItem } from "@/components/package/theme";

export function generateMetadata(): Promise<Metadata> {
  return buildMetadata(
    "services",
    { title: `Our Product List | ${site.shortName}`, description: "Choose a category, then select a product to read about it." },
    "/products/details",
  );
}

export default async function ProductDetailsPage() {
  const packages = (await fetchAPI<PackageItem[]>("package")) ?? [];
  return <ProductList packages={packages} />;
}
