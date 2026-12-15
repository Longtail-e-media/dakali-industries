import Link from "next/link";
import { getServices } from "@/lib/data";
import FallbackImage from "./FallbackImage";

export default async function FacilitiesSection() {
  const service = await getServices(1);
  const facilities = service?.[0]?.items ?? [];

  if (facilities.length === 0) return null;

  return (
    <section className="border-b border-line py-[clamp(3rem,6vw,5rem)]" id="industries" aria-labelledby="supply-title">
      <div className="wrap">
        <div className="mb-14 grid grid-cols-[1fr_1fr] items-center tab:grid-cols-[minmax(0,1fr)] tab:gap-5">
          <h2 className="text-[clamp(2.4rem,5vw,3.9rem)] text-(--color-ink)" id="supply-title">
            Supporting a Wide <span className="block">Range of Industries</span>
          </h2>
          <p className="flex items-center self-stretch border-l-2 border-line pl-10 text-[1.15rem] tab:border-l-0 tab:pl-0">
            Our industrial raw materials support manufacturers across different sectors, helping them meet their production needs with dependable sourcing and product solutions.
          </p>
        </div>
        <ul className="grid grid-cols-3 gap-9 tab:grid-cols-[1fr_1fr] tab:gap-5 phone:grid-cols-[minmax(0,1fr)]" id="supply">
          {facilities.map((item: any, i: number) => {
            const imgSrc = item.gallery_images?.[0]?.src || (Array.isArray(item.img) ? item.img[0] : item.img) || item.image;
            const desc = (item.content_0 || item.description || "").replace(/<\/?[^>]+>/g, "").trim();
            return (
              <li key={item.id ?? i} className="group relative flex cursor-pointer flex-col overflow-hidden bg-blue-deep text-white" tabIndex={0}>
                <FallbackImage
                  className="block h-full w-full object-cover transition-[scale] duration-400 group-hover:scale-106"
                  src={imgSrc}
                  alt=""
                  width={400}
                  height={290}
                  sizes="(max-width: 600px) 100vw, (max-width: 900px) 50vw, 33vw"
                />
                <h3 className="relative grid min-h-[35px] place-items-center bg-blue-deep p-3 text-center text-[1.05rem] group-hover:text-transparent group-focus-within:text-transparent">
                  {item.title}
                </h3>
                <div className="invisible absolute inset-0 flex flex-col items-center justify-center gap-[.9rem] bg-[#d5141df0] p-6 text-center opacity-0 transition-[opacity,visibility] duration-300 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                  <p className="max-w-[32ch] font-head text-[1.5rem]/[normal] font-bold" aria-hidden="true">{item.title}</p>
                  {desc && <p className="line-clamp-4 max-w-[32ch]">{desc}</p>}
                  {item.linksrc && (
                    <Link href={item.linksrc} className="text-white underline">
                      View<span className="sr-only"> {item.title}</span>
                    </Link>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
