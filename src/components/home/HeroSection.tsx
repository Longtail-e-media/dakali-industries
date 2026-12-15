import Link from "next/link";

// Static content from the Tailwind static site.
const stats = [
  { n: "180+", label: "Auxiliaries" },
  { n: "100+", label: "Pigments" },
  { n: "50+", label: "Chemicals" },
  { n: "25+", label: "Enzymes" },
];
const hubs = [
  { name: "Teku", role: "Main office" },
  { name: "Bhaisepati", role: "Valley warehouse" },
  { name: "Bharatpur", role: "Central warehouse" },
];
const cell =
  "flex h-full flex-col justify-center border-l-[3px] border-transparent p-5 text-ink no-underline hover:border-red hover:bg-tech";

export default function HeroSection() {
  return (
    <section className="border-b border-line bg-grid">
      <div className="wrap grid grid-cols-[7fr_5fr] py-20 tab:grid-cols-[minmax(0,1fr)]">
        <div className="self-center px-[clamp(1.25rem,4vw,3rem)] py-[clamp(2.5rem,6vw,5.5rem)]">
          <h1 className="text-(--color-ink)">
            Your Partner in Industrial Excellence
          </h1>
          <p className="mt-5 max-w-[54ch] text-[1.15rem] text-muted">
            Connecting global chemical manufacturers with Nepal&apos;s industries through quality raw materials, reliable supply and trusted partnerships.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="products-that-power-production" className="btn">
              Explore Products
            </Link>
            <Link href="/inquiry" className="btn bg-transparent border-black text-black hover:bg-blue hover:border-blue duration-300 hover:text-white">
              Inquiry Now
            </Link>
          </div>
        </div>
        <div className="flex flex-col border-l border-line tab:border-t tab:border-l-0">
          <div className="bg-blue-deep px-5 py-[.9rem] font-head text-[.95rem] font-semibold text-white">Live portfolio</div>
          <ul className="grid flex-1 grid-cols-2 gap-px bg-line">
            <li className="col-span-full bg-white">
              <Link href="/products" className={cell}>
                <strong className="font-head text-[3.5rem]/[1.1] font-bold">200+</strong>
                <span className="text-muted">Dyes</span>
              </Link>
            </li>
            {stats.map(({ n, label }) => (
              <li key={label} className="bg-white">
                <Link href="/products" className={cell}>
                  <strong className="font-head text-[2rem]/[1.1] font-bold">{n}</strong>
                  <span className="text-muted">{label}</span>
                </Link>
              </li>
            ))}
          </ul>
          <div className="grid grid-cols-3 border-t border-line bg-tech text-[.85rem]">
            {hubs.map(({ name, role }) => (
              <div key={name} className="border-r border-line px-4 py-[.8rem] last:border-0">
                <b className="font-code block font-medium">{name}</b>
                {role}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
