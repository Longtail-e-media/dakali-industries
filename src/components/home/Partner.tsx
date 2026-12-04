import Image from "next/image";
import Link from "next/link";

import { getHomeArticleById, getSiteRegulars, findArticleById, getSocialGroup } from "@/lib/data";
import { DecorativeGlow } from "@/components/ui/DecorativeBlobs";
import { contact } from "@/config/site";

export default async function Partner() {
    const data = await findArticleById("10");
      const clientlogo = await getSocialGroup(3);
  return (
<>
<section className="border-b border-line py-[clamp(3rem,6vw,5rem)]">
  <div className="wrap">
    <div className="mb-8 grid grid-cols-[1fr_1fr] [align-items:center] gap-8 border-t-[3px] border-blue pt-5 tab:grid-cols-[minmax(0,1fr)] tab:gap-3">
      <h2 className="text-[clamp(2.4rem,5vw,3rem)]" id="supply-title">
        A Reliable Partner for
        <span className="block text-red"> Your Production Needs</span>
      </h2>
      <p className="text-muted">
        Manufacturing requires more than materials. It requires the right
        products, dependable supply and a partner who understands your business.
      </p>
    </div>
    <div className="grid grid-cols-[5fr_7fr] [align-items:start] gap-[clamp(2rem,5vw,4rem)] tab:grid-cols-[minmax(0,1fr)]">
      <div>
        <p className="text-2xl font-medium">
          Business-to-business distribution across Nepal, built on experience
          and trust.
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <a className="btn line hover:transition-all" href="inquiry.html">
            Send Your Requirements
          </a>
        </div>
      </div>
      <ul className="border-t border-line">
        <li className="grid grid-cols-[200px_1fr] gap-4 border-b border-line py-[1.1rem] phone:grid-cols-[minmax(0,1fr)]">
          <b className="font-head">Technical expertise</b>
          <p>Help selecting and applying the right grade for your process.</p>
        </li>
        <li className="grid grid-cols-[200px_1fr] gap-4 border-b border-line py-[1.1rem] phone:grid-cols-[minmax(0,1fr)]">
          <b className="font-head">On-time delivery</b>
          <p>
            Dispatch supported by warehouses in Bhaisepati, Lalitpur and
            Bharatpur, Chitwan.
          </p>
        </li>
        <li className="grid grid-cols-[200px_1fr] gap-4 border-b border-line py-[1.1rem] phone:grid-cols-[minmax(0,1fr)]">
          <b className="font-head">Customer-centric solutions</b>
          <p>
            Recommendations built around what you manufacture and how you
            manufacture it.
          </p>
        </li>
        <li className="grid grid-cols-[200px_1fr] gap-4 border-b border-line py-[1.1rem] phone:grid-cols-[minmax(0,1fr)]">
          <b className="font-head">Compliant materials</b>
          <p>
            Internationally compliant raw materials from established global
            suppliers.
          </p>
        </li>
      </ul>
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
