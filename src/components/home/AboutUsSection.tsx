import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BedDouble, Building2, Dumbbell } from "lucide-react";
import { getHomeArticleById, getSiteRegulars } from "@/lib/data";
import { DecorativeGlow } from "@/components/ui/DecorativeBlobs";
import { contact } from "@/config/site";

// Static content from the Tailwind static site.
const stats = [
  { n: "550+", label: "Raw material products" },
  { n: "25+", label: "Years of trusted supply" },
];

export default async function AboutUsSection() {
    const data = await getHomeArticleById(1);
  const siteRegulars = await getSiteRegulars();
  return (
    <section className="border-b border-line py-[clamp(3rem,6vw,5rem)]" aria-labelledby="about-title">
      <div className="wrap grid grid-cols-[minmax(0,5fr)_minmax(0,6fr)] items-center gap-[clamp(2rem,7vw,7rem)] tab:grid-cols-[minmax(0,1fr)]">
        <div className="relative ml-[58px] bg-[#ebebeb] px-[clamp(1.5rem,6vw,6rem)] py-[clamp(3rem,7vw,6rem)] before:absolute before:-left-[58px] before:top-[46px] before:h-[58px] before:w-[116px] before:bg-[linear-gradient(90deg,var(--color-yellow)_50%,#fff_0)] before:content-[''] phone:ml-[29px] phone:before:-left-[29px] phone:before:h-[29px] phone:before:w-[58px]">
          <dl>
            {stats.map(({ n, label }, i) => (
              <div key={label} className={`flex flex-col-reverse ${i ? "mt-8" : ""}`}>
                <dt className="font-head text-[1.35rem]/[normal] font-bold">{label}</dt>
                <dd className="font-body text-[clamp(4.5rem,9vw,7rem)]/[1.05] font-semibold tracking-[-0.02em] outline-text-ink">{n}</dd>
              </div>
            ))}
          </dl>
          <svg className="mt-6 ml-auto block w-[60px] fill-none stroke-ink stroke-[5]" viewBox="0 0 60 60" aria-hidden="true">
            <path d="M3 3L55 55M55 20V55H20" />
          </svg>
        </div>
        <div>

          <p className="mb-3 text-[.95rem] text-blue-deep">{data.title}</p>
       <h2 id="about-title" className="mb-5">
       {data.subtitle}
      </h2>

            {data.content ? (
              <div dangerouslySetInnerHTML={{ __html: data.content }}
              />
            ) : (
              <p className="luxury-subtitle mb-10 ">Content Not Available</p>
            )}

        </div>
      </div>
    </section>
  );
}
