interface PartnerItem {
  image: string | null;
  title: string;
  url: string;
}

export default function PartnerSlider({ items }: { items?: PartnerItem[] }) {
  // Entries without an uploaded logo have nothing to show.
  const partners = items?.filter((p) => p.image) ?? [];
  if (partners.length === 0) return null;

  return (
    <section
      className="border-b border-line py-[clamp(3rem,6vw,5rem)] bg-world text-center"
      aria-labelledby="reps-title"
    >
      <div className="wrap">
        <h2
          className="text-[clamp(2rem,4.6vw,3.75rem)] text-blue-deep"
          id="reps-title"
        >
          Global <span className="text-red">Partnerships</span>
        </h2>
        <p className="mx-auto mt-6 max-w-[62ch] text-[1.1rem] text-muted">
          Through our partnerships with established international manufacturers,
          we bring quality industrial raw materials to Nepal and support local
          businesses with dependable supply and product knowledge.
        </p>
        <ul className="mt-14 grid grid-cols-4 gap-x-6 gap-y-12 tab:grid-cols-[1fr_1fr] tab:gap-x-4 tab:gap-y-6">
          {partners.map((p) => (
            <li key={p.title}>
              <a
                className="group relative grid h-[120px] place-items-center"
                href={p.url}
                target="_blank"
                rel="noopener"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  className="h-20 w-[min(180px,90%)] object-contain transition-[filter,scale] duration-250 group-hover:scale-108 group-focus-visible:scale-108"
                  src={p.image!}
                  alt=""
                />
                <span className="sr-only">{p.title}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
