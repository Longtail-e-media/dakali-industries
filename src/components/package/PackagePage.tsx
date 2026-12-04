"use client";

import PackageHero from "./sections/PackageHero";
import PackageIntro from "./sections/PackageIntro";
import AmenitiesGrid from "./sections/AmenitiesGrid";

export default function PackagePage({
  pkg,
  isArticle = false,
}: {
  pkg: any;
  isArticle?: boolean;
}) {
  if (!pkg) return null;

  const { title, subtitle = [], description = [], id } = pkg;
  console.log(pkg);

  return (
<>
      <PackageIntro label={title} title={subtitle} description={description} id={id} />


</>
  );
}
