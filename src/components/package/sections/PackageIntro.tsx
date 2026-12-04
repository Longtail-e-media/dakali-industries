


export default function PackageIntro({
  label,
  title,
  id,
  subtitle,
  description,
  className,
  dark = false,
}: {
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

{ id == "9" && (
    <nav className="mt-8" aria-label="Product types">
  <ul className="flex flex-wrap gap-3">
    <li>
      <a
        className="flex items-center gap-2 rounded-full border border-line bg-white py-2 pr-4 pl-2 font-head text-[.95rem] font-semibold text-ink no-underline hover:border-ink"
        href="#dyes"
      >
        <span className="grid size-8 place-items-center rounded-full bg-rose-600 text-white">
          <svg
            className="size-[18px]"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11Z" />
            <path d="M9 14a3 3 0 0 0 3 3" />
          </svg>
        </span>
        Dyes
      </a>
    </li>
    <li>
      <a
        className="flex items-center gap-2 rounded-full border border-line bg-white py-2 pr-4 pl-2 font-head text-[.95rem] font-semibold text-ink no-underline hover:border-ink"
        href="#pigments"
      >
        <span className="grid size-8 place-items-center rounded-full bg-violet-600 text-white">
          <svg
            className="size-[18px]"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <circle cx={7} cy={8} r={3} />
            <circle cx="16.5" cy={7} r={2} />
            <circle cx="14.5" cy="15.5" r={4} />
            <circle cx={6} cy={17} r="1.5" />
          </svg>
        </span>
        Pigments
      </a>
    </li>
    <li>
      <a
        className="flex items-center gap-2 rounded-full border border-line bg-white py-2 pr-4 pl-2 font-head text-[.95rem] font-semibold text-ink no-underline hover:border-ink"
        href="#chemicals"
      >
        <span className="grid size-8 place-items-center rounded-full bg-sky-700 text-white">
          <svg
            className="size-[18px]"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M9 3h6M10 3v6l-5.5 9.5A1.7 1.7 0 0 0 6 21h12a1.7 1.7 0 0 0 1.5-2.5L14 9V3M7.5 15h9" />
          </svg>
        </span>
        Chemicals
      </a>
    </li>
    <li>
      <a
        className="flex items-center gap-2 rounded-full border border-line bg-white py-2 pr-4 pl-2 font-head text-[.95rem] font-semibold text-ink no-underline hover:border-ink"
        href="#auxiliaries"
      >
        <span className="grid size-8 place-items-center rounded-full bg-amber-700 text-white">
          <svg
            className="size-[18px]"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M10 4l1.8 5.2L17 11l-5.2 1.8L10 18l-1.8-5.2L3 11l5.2-1.8L10 4ZM18 15l.8 2.2 2.2.8-2.2.8L18 21l-.8-2.2L15 18l2.2-.8L18 15Z" />
          </svg>
        </span>
        Auxiliaries
      </a>
    </li>
    <li>
      <a
        className="flex items-center gap-2 rounded-full border border-line bg-white py-2 pr-4 pl-2 font-head text-[.95rem] font-semibold text-ink no-underline hover:border-ink"
        href="#enzymes"
      >
        <span className="grid size-8 place-items-center rounded-full bg-emerald-700 text-white">
          <svg
            className="size-[18px]"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M5 19C5 10 11 5 20 4c0 9-5 15-14 14M5 20c2-5 5-8 10-11" />
          </svg>
        </span>
        Enzymes
      </a>
    </li>
  </ul>
</nav>


)}



  </div>



</section>
           {description && (
          <div
            dangerouslySetInnerHTML={{ __html: description }}

          />
        )}
    </main>
  );
}
