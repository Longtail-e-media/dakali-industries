import { getSiteRegulars } from "@/lib/data";

const card =
  "block rounded-2xl border px-6 py-[1.4rem] no-underline transition-[translate,box-shadow] duration-200 hover:-translate-y-[3px] hover:shadow-[inset_0_-3px_0_var(--color-red),0_16px_30px_-18px_#075f9666]";

const first = (s?: string) => s?.split(",")[0]?.trim();

export default async function ContactDetail() {
  const r = await getSiteRegulars();
  const phone = first(r?.landline_info) || first(r?.contact_info);
  const email = first(r?.email_address);
  const address = r?.fiscal_address || "";
  const mapHref = r?.location_url || `https://www.google.com/maps?q=${encodeURIComponent(address)}`;

  return (
    <ul className="mx-auto mb-10 grid max-w-7xl grid-cols-1 gap-4 px-5 md:grid-cols-3">
      {phone && (
        <li>
          <a
            className={`${card} border-blue-deep bg-blue-deep !text-white`}
            href={`tel:${phone.replace(/\s+/g, "")}`}
          >
            <small className="mb-[.35rem] block font-head text-[.85rem] font-semibold opacity-80">Call us</small>
            <strong className="mono block text-[1.15rem] [overflow-wrap:anywhere]">{phone}</strong>
          </a>
        </li>
      )}
      {email && (
        <li>
          <a className={`${card} border-line bg-white !text-ink`} href={`mailto:${email}`}>
            <small className="mb-[.35rem] block font-head text-[.85rem] font-semibold opacity-80">Email us</small>
            <strong className="mono block text-[1.15rem] [overflow-wrap:anywhere]">{email}</strong>
          </a>
        </li>
      )}
      {address && <li>
        <a
          className={`${card} border-line bg-white !text-ink`}
          href={mapHref}
          target="_blank"
          rel="noopener"
        >
          <small className="mb-[.35rem] block font-head text-[.85rem] font-semibold opacity-80">Visit us</small>
          <strong className="block text-[1.15rem] [overflow-wrap:anywhere]">{address}</strong>
        </a>
      </li>}
    </ul>
  );
}
