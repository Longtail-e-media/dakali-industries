import Image from "next/image";
import Link from "next/link";

import { getHomeArticleById, getSiteRegulars, findArticleById, getSocialGroup } from "@/lib/data";
import { DecorativeGlow } from "@/components/ui/DecorativeBlobs";
import { contact } from "@/config/site";

export default async function Partner() {
    const data = await findArticleById("7");
      const clientlogo = await getSocialGroup(3);
      console.log(data);
  return (
<>
<section className="border-b border-line py-[clamp(3rem,6vw,5rem)]">
  <div className="wrap">
    <div className="mb-8 grid grid-cols-[1fr_1fr] [align-items:center] gap-8 pt-5 tab:grid-cols-[minmax(0,1fr)] tab:gap-3">
      <h2 className="text-[clamp(2.4rem,5vw,3rem)] text-(--color-ink)" id="supply-title">
        A Reliable Partner for
        <span className="block"> Your Production Needs</span>
      </h2>
      <p className="text-muted">
        Manufacturing requires more than materials. It requires the right
        products, dependable supply and a partner who understands your business.
      </p>
    </div>
    <div className="grid grid-cols-[5fr_7fr] [align-items:start] gap-[clamp(2rem,5vw,4rem)] tab:grid-cols-[minmax(0,1fr)]">
      <div className="lg:sticky lg:top-50">
        <p className="text-2xl font-medium">
          Business-to-business distribution across Nepal, built on experience
          and trust.
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <a className="btn line hover:transition-all" href="#footer-form">
           Request Technical Support
          </a>
        </div>
      </div>

      {data?.content && <div dangerouslySetInnerHTML={{ __html: data.content }} />}
    </div>
    <div className="mt-8 grid grid-cols-6 gap-4 nav:grid-cols-3 phone:grid-cols-[1fr_1fr]">
      {clientlogo?.items?.map((item: any, i: number) => (
        <figure key={i} className="slot aspect-[5/3]">
          <a href={item.url || undefined} target="_blank" rel="noopener noreferrer" title={item.title}>
            <img src={item.image} alt={item.title || `Client ${i + 1}`} />
          </a>
        </figure>
      ))}
    </div>
  </div>
</section>

</>

  );
}
