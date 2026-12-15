"use client";
import { useState } from "react";

const HUBS = [
  { tag: "Kathmandu-12", name: "Main office", place: "102, Nakyo Gali, Teku", q: "102 Nakyo Gali, Teku, Kathmandu" },
  { tag: "Chitwan", name: "Central warehouse", place: "Ward No. 16, Bharatpur", q: "27.672314,84.367491", link: "https://maps.app.goo.gl/c6KGvVFsy2TZq5JR8" },
  { tag: "Lalitpur", name: "Valley warehouse", place: "Ward No. 25, Bhaisepati", q: "27.651089,85.305127", link: "https://maps.app.goo.gl/e2x54EjFxo1aUkXv7" },
];

export default function MapSection({ address, mapUrl, linkUrl }: { address?: string; mapUrl?: string; linkUrl?: string }) {
  const [active, setActive] = useState(0);
  const hub = HUBS[active];
  const url = `https://www.google.com/maps?q=${encodeURIComponent(hub.q)}`;
  const main = active === 0;
  const embed = `${url}&output=embed`;
  const href = main ? linkUrl || mapUrl || url : hub.link ?? url;

  return (
    <div className="mx-auto max-w-7xl px-5">
      <div className="mb-8 grid items-end gap-3 border-t-[3px] border-blue pt-5 md:grid-cols-2 md:gap-8">
        <h2 className="text-3xl">Supply hubs</h2>
        <p className="text-muted">Select a location to see it on the map.</p>
      </div>
      <div className="grid gap-5 lg:grid-cols-[340px_minmax(0,1fr)]">
        <ul className="grid auto-rows-fr gap-3">
          {HUBS.map((h, i) => (
            <li key={h.name}>
              <button
                type="button"
                onClick={() => setActive(i)}
                aria-current={i === active}
                className="flex h-full w-full cursor-pointer flex-col items-start justify-center gap-[.3rem] rounded-[14px] border border-l-4 border-line bg-white px-[1.4rem] py-5 text-left text-ink transition-[border-color,box-shadow] duration-200 hover:border-l-red aria-[current=true]:border-blue aria-[current=true]:shadow-[0_16px_30px_-20px_#075f9673]"
              >
                <span className="mono text-xs uppercase text-muted">{h.tag}</span>
                <strong className="font-head text-[1.1rem] font-bold">{h.name}</strong>
                <span className="text-muted">{i === 0 && address ? address : h.place}</span>
              </button>
            </li>
          ))}
        </ul>
        <div className="flex flex-col overflow-hidden rounded-[18px] border border-line bg-white">
          <iframe
            key={embed}
            className="min-h-[320px] w-full flex-1 border-0 bg-tech lg:min-h-[420px]"
            title={`Map of ${hub.name}`}
            src={embed}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
          <a className="border-t border-line px-5 py-[.85rem] font-head font-semibold" href={href} target="_blank" rel="noopener">
            Open in Google Maps
          </a>
        </div>
      </div>
    </div>
  );
}
