"use client";

import { useEffect, useRef, useState } from "react";
import { theme, type PackageItem } from "../theme";

export default function ProductList({ packages, initialFilter = "all" }: { packages: PackageItem[]; initialFilter?: string }) {
  const [filter, setFilter] = useState(initialFilter);
  const [open, setOpen] = useState<{ type: string; title: string; text: string } | null>(null);
  const [shown, setShown] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  const show = (x: NonNullable<typeof open>) => {
    clearTimeout(timer.current);
    setOpen(x);
    dialog.current?.showModal();
    requestAnimationFrame(() => setShown(true)); // next frame so the transition runs
  };
  // Fade out first, then close the native dialog once the transition ends.
  const close = () => {
    setShown(false);
    timer.current = setTimeout(() => dialog.current?.close(), 200);
  };

  const items = packages
    .filter((p) => filter === "all" || p.slug === filter)
    .flatMap((p) => (p.product ?? []).map((x) => ({ ...x, type: p.title, slug: p.slug })));

  const pill =
    "cursor-pointer rounded-sm border border-line bg-white px-5 py-2 font-head text-[.95rem] font-semibold text-ink hover:border-ink aria-pressed:border-blue-deep aria-pressed:bg-blue-deep aria-pressed:text-white";

  return (
    <main id="main">
      <section className="border-b border-line bg-tech py-[clamp(2.5rem,5vw,4rem)]">
        <div className="wrap">
          <h1 className="border-l-6 border-blue pl-4 text-[clamp(2rem,4vw,3rem)]">Our Product List</h1>
          <p className="mt-5 max-w-[60ch] text-[1.15rem] text-muted">
            Choose a category, then select a product to read about it.
          </p>
        </div>
      </section>
      <section className="border-b border-line py-[clamp(3rem,6vw,5rem)]">
        <div className="wrap">
          <div className="flex flex-wrap gap-3" role="group" aria-label="Filter products by type">
            {[{ slug: "all", title: "All" }, ...packages].map((p) => (
              <button key={p.slug} type="button" className={pill} aria-pressed={filter === p.slug} onClick={() => setFilter(p.slug)}>
                {p.title}
              </button>
            ))}
          </div>
          <ul className="mt-8 grid grid-cols-4 gap-5 tab:grid-cols-2 phone:grid-cols-1">
            {items.map((x, i) => (
              <li key={`${x.slug}-${i}`}>
                <button
                  type="button"
                  aria-haspopup="dialog"
                  className={`grid size-full cursor-pointer content-start justify-items-start gap-1 border border-l-6 border-line bg-white p-6 text-left hover:bg-tech ${theme(x.slug).edge}`}
                  onClick={() => show(x)}
                >
                  <span className="text-[.9rem] text-muted">{x.type}</span>
                  <span className="font-head text-[1.15rem] font-bold">{x.title}</span>
                </button>
              </li>
            ))}
          </ul>
          {items.length === 0 && <p className="mt-8 text-muted">No products found.</p>}
        </div>
      </section>
      <dialog
        ref={dialog}
        aria-labelledby="product-title"
        data-shown={shown}
        onCancel={(e) => {
          e.preventDefault();
          close();
        }}
        onClick={(e) => e.target === e.currentTarget && close()}
        className="fixed inset-0 m-auto h-fit max-h-[85vh] w-[min(520px,100%-2rem)] overflow-auto rounded-xl opacity-0 scale-95 transition duration-200 data-[shown=true]:scale-100 data-[shown=true]:opacity-100 backdrop:opacity-0 backdrop:transition-opacity backdrop:duration-200 data-[shown=true]:backdrop:opacity-100 border-0 border-t-4 border-blue bg-white p-[clamp(1.5rem,4vw,2.25rem)] text-ink shadow-2xl backdrop:bg-[#075f9699]"
      >
        <button
          type="button"
          onClick={close}
          aria-label="Close"
          className="absolute top-3 right-3 grid size-9 cursor-pointer place-items-center rounded-full text-muted hover:bg-tech hover:text-ink"
        >
          <svg className="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
        </button>
        <p className="pr-8 text-[.9rem] text-muted">{open?.type}</p>
        <h2 className="mt-1" id="product-title">{open?.title}</h2>
        <p className="mt-4 whitespace-pre-line text-[1.1rem]">{open?.text}</p>
      </dialog>
    </main>
  );
}
