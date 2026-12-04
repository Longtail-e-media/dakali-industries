"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { BreadcrumbNoBanner } from "@/components/ui/Breadcrumb";
import { DecorativeGlow, DecorativeAccent } from "@/components/ui/MandalaMotif";
import placeholderAbout from "@/assets/images/placeholder-about.webp";
import { getSiteRegulars } from "@/lib/data";
import { links } from "@/config/site";
interface AboutData {
  title?: string;
  subtitle?: string;
  content?: string;
}

// Static wrapper copied from about.html; only the hero text and the trailing body come from the CMS.
const JOURNEY = [
  ["Origins", "A family shop in Bangemuda", "The business began as a humble shop in inner Kathmandu, originally dealing in textiles, carpets and dyes."],
  ["2058 BS (2001–02 AD)", "Dakali is established", "Inspired by the need to bridge the gap between global suppliers and local industries, so that Nepalese businesses have access to high-quality raw materials."],
  ["Expansion", "A wider industrial market", "Over the years the company expanded beyond textiles and carpets, building on experience and trust."],
  ["Today", "A premier raw material supplier", "Dyes, auxiliaries, pigments, chemicals and enzymes for manufacturers across nine business fields."],
  ["Next", "Personal care and Made-in-Nepal cosmetics", "Expanding into the personal care industry as part of diversification and sustainable growth."],
];

const SECTION = "border-b border-line py-[clamp(3rem,6vw,5rem)]";

export default function AboutPage({ data }: { data: AboutData }) {
  return (
    <>
    <main id="main">      <section className="border-b border-line bg-tech py-[clamp(2.5rem,5vw,4rem)]">
        <div className="wrap">
          <h1 className="border-l-6 border-blue pl-4 text-[clamp(2rem,4vw,3rem)]">{data.title}</h1>
          {data.subtitle && (
            <p className="mt-5 max-w-[54ch] text-[1.15rem] text-muted">{data.subtitle}</p>
          )}
        </div>
      </section>


      {data.content && <div dangerouslySetInnerHTML={{ __html: data.content }} />}
      </main>

    </>
  );
}
