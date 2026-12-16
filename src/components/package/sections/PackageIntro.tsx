import Link from "next/link";
import { theme, type PackageItem } from "../theme";

export default function PackageIntro({
  label,
  title,
  id,
  subtitle,
  description,
  className,
  dark = false,
  packages = [],
}: {
  packages?: PackageItem[];
  label?: string;
  title?: string;
  id?: number | string;
  subtitle?: string;
  description?: string;
  className?: string;
  dark?: boolean;
}) {
  return (
    <main id="main">
<section className="border-b border-line bg-tech py-[clamp(2.5rem,5vw,4rem)]">
  <div className="wrap">
    <h1 className="border-l-6 border-blue pl-4 text-[clamp(2rem,4vw,3rem)]">
      {label}
    </h1>
    {title && (
      <p className="mt-5 max-w-[54ch] text-[1.15rem] text-muted">{title}</p>
    )}

{packages.length > 0 && (
    <nav className="mt-8" aria-label="Product types">
      <ul className="flex flex-wrap gap-3">
        <li>
          <Link
            className="flex items-center gap-2 rounded-full border border-line bg-white py-2 pr-4 pl-2 font-head text-[.95rem] font-semibold text-ink no-underline hover:border-ink"
            href="/products/details"
          >
            <span className="grid size-8 place-items-center rounded-full bg-blue-deep text-white">
              <svg className="size-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="4" y="4" width="6.5" height="6.5" rx="1" />
                <rect x="13.5" y="4" width="6.5" height="6.5" rx="1" />
                <rect x="4" y="13.5" width="6.5" height="6.5" rx="1" />
                <rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1" />
              </svg>
            </span>
            View All
          </Link>
        </li>
        {packages.map((p) => {
          const t = theme(p.slug);
          return (
            <li key={p.id}>
              <a
                className="flex items-center gap-2 rounded-full border border-line bg-white py-2 pr-4 pl-2 font-head text-[.95rem] font-semibold text-ink no-underline hover:border-ink"
                href={`#${p.slug}`}
              >
                <span className={`grid size-8 place-items-center rounded-full text-white ${t.solid}`}>
                  {p.image && <img src={p.image} alt="" className="size-[18px] object-contain brightness-0 invert" />}
                </span>
                {p.title}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
)}



  </div>



</section>
      {packages.length > 0 && (
        <section className="border-b border-line py-[clamp(3rem,6vw,5rem)]">
          <div className="wrap grid gap-8">
            {packages.map((p) => {
              const t = theme(p.slug);
              return (
                <article
                  key={p.id}
                  id={p.slug}
                  aria-labelledby={`${p.slug}-title`}
                  className="grid scroll-mt-32 grid-cols-[minmax(0,1fr)_minmax(0,1fr)] overflow-hidden rounded-xl border border-line bg-white shadow-sm tab:grid-cols-[minmax(0,1fr)]"
                >
                  <div className={`${t.soft} p-[clamp(1.5rem,3.5vw,2.75rem)]`}>
                    <div className="flex items-center gap-4">
                      <span className={`grid size-16 place-items-center rounded-2xl text-white ${t.solid}`}>
                        {p.image && <img src={p.image} alt="" className="size-9 object-contain brightness-0 invert" />}
                      </span>
                      <h2 className={t.text} id={`${p.slug}-title`}>{p.title}</h2>
                    </div>
                    {p.description && <div className="mt-4 text-[1.1rem]/[1.6] [&_a]:underline [&_ol]:list-decimal [&_ol]:pl-5 [&_p+p]:mt-3 [&_ul]:list-disc [&_ul]:pl-5" dangerouslySetInnerHTML={{ __html: p.description }} />}

                    {!!p.product?.length && (
                      <Link
                        href={`/products/details?type=${encodeURIComponent(p.slug)}`}
                        className={`mt-6 inline-flex items-center gap-2 rounded-full px-5 py-2 font-head text-[.95rem] font-semibold text-white no-underline hover:opacity-90 ${t.solid}`}
                      >
                        View {p.title} list
                        <span aria-hidden="true">→</span>
                      </Link>
                    )}
                  </div>
                  <div className="grid content-center gap-4 p-[clamp(1.5rem,3.5vw,2.75rem)]">
                    <h3 className="text-[.8rem] tracking-[.08em] text-muted uppercase">{p.sub_title?.trim() || "Business use"}</h3>
                    {p.brief && <div className="text-[1.2rem]/[1.6] [&_a]:underline [&_ol]:list-decimal [&_ol]:pl-5 [&_p+p]:mt-3 [&_ul]:list-disc [&_ul]:pl-5" dangerouslySetInnerHTML={{ __html: p.brief }} />}
                    {!!p.tag?.length && (
                      <ul className="flex flex-wrap gap-2">
                        {p.tag.map((x) => (
                          <li key={x} className={`rounded-full px-4 py-[.35rem] font-head text-[.85rem] font-semibold ${t.soft} ${t.text}`}>{x}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      )}
           {description && (
          <div
            dangerouslySetInnerHTML={{ __html: description }}

          />
        )}
    </main>
  );
}
