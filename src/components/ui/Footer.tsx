import { getMenuItems, getSiteRegulars, getVirtualTour } from "@/lib/data";
import FloatingButtons from "./Floating";
import FooterForm from "./FooterForm";
import { site, contact, address } from "@/config/site";

const toList = (value?: string) =>
  (value ?? "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

// API values may contain <br>; split into lines instead of injecting HTML
const toLines = (value?: string) =>
  (value ?? "")
    .split(/<br\s*\/?>|\r?\n/i)
    .map((s) => s.trim())
    .filter(Boolean);

const h3 = "mb-2 text-[1.05rem]";
const link = "text-yellow wrap-anywhere";

export default async function Footer() {
  const [footerMenu, headerMenu, siteRegulars, virtualTour] = await Promise.all([
    getMenuItems(2),
    getMenuItems(1),
    getSiteRegulars(),
    getVirtualTour<any>(),
  ]);

  const menuItems = footerMenu.length ? footerMenu : headerMenu; // CMS footer menu may be empty

  // The tour endpoint returns [] until the CMS has one configured.
  const hasVirtualTour = Array.isArray(virtualTour)
    ? virtualTour.length > 0
    : !!virtualTour && Object.keys(virtualTour?.scenes || {}).length > 0;

  const copyright = (siteRegulars?.copyright || `© {year} ${site.name}`)
    .replace("{year}", String(new Date().getFullYear()))
    .trim();
  const fiscalAddress = toLines(siteRegulars?.fiscal_address || address.full);
  const warehouses = toLines(siteRegulars?.mail_address);
  const phones = toList(siteRegulars?.contact_info || siteRegulars?.landline_info || contact.phone);
  const emails = toList(siteRegulars?.email_address || contact.email);

  return (
    <>
      <footer className="relative isolate overflow-hidden bg-blue-deep text-white before:absolute before:inset-y-0 before:left-0 before:right-[30%] before:-z-1 before:bg-[url(/world-dots.svg)] before:bg-center before:bg-[length:1100px_auto] before:bg-no-repeat before:opacity-12 before:content-['']">
        <div className="wrap grid items-center gap-[clamp(2rem,6vw,6rem)] py-[clamp(3rem,6vw,5rem)] grid-cols-[minmax(0,6fr)_minmax(0,5fr)] tab:grid-cols-[minmax(0,1fr)]">
          <div>
            <h2 className="text-[clamp(1.9rem,3.4vw,2.75rem)]">Let&apos;s Support Your Next Production Requirement.</h2>
            <div className="mt-10 grid max-w-[620px] grid-cols-[1fr_1fr] gap-8 phone:grid-cols-[minmax(0,1fr)]">
              <div>
                <h3 className={h3}>Kathmandu</h3>
                <address>
                  {fiscalAddress.map((line, i) => (
                    <span key={i}>
                      {i > 0 && <br />}
                      {line}
                    </span>
                  ))}
                </address>
              </div>
              <div>
                <h3 className={h3}>Phone</h3>
                {phones.map((p) => (
                  <a key={p} className={`${link} block`} href={`tel:${p.replace(/[^\d+]/g, "")}`}>
                    {p}
                  </a>
                ))}
              </div>
              {warehouses.length > 0 && (
                <div>
                  <h3 className={h3}>Warehouses</h3>
                  <address>
                    {warehouses.map((line, i) => (
                      <span key={i}>
                        {i > 0 && <br />}
                        {line}
                      </span>
                    ))}
                  </address>
                </div>
              )}
              <div>
                <h3 className={h3}>Email</h3>
                <p>Interested in working with us?</p>
                {emails.map((e) => (
                  <a key={e} className={`${link} block`} href={`mailto:${e}`}>
                    {e}
                  </a>
                ))}
              </div>
            </div>
            <p className="mt-12 whitespace-nowrap font-body text-[clamp(3rem,7.5vw,6rem)]/[1] font-semibold tracking-[-0.03em] outline-text-yellow">
              Since 2058 BS
            </p>
          </div>

          <div id="footer-form" className="relative scroll-mt-24 bg-white p-[clamp(1.5rem,4vw,3.5rem)] text-ink after:absolute after:-right-7 after:bottom-7 after:h-14 after:w-28 after:bg-[linear-gradient(90deg,var(--color-blue-deep)_50%,#fff_0)] after:content-[''] phone:after:hidden">
            <h2 className="text-[clamp(1.9rem,3vw,2.5rem)]">Get in Touch</h2>
            <p className="mt-3 text-muted">Tell us what you need and how to reach you.</p>
            <FooterForm />
          </div>
        </div>

        <div className="wrap flex flex-wrap justify-between gap-x-8 gap-y-3 border-t border-[#ffffff26] py-5 text-[.85rem]">
          <span>
            {copyright} | Developed By{" "}
            <a href="https://longtail.info/" className="text-white no-underline" target="_blank" rel="noopener">
              Longtail e-media
            </a>
          </span>
          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-6 gap-y-2">
              {menuItems.map((item) => (
                <li key={item.id}>
                  <a className="text-white no-underline hover:text-yellow" href={item.link}>
                    {item.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </footer>

      <FloatingButtons whatsappNumber={siteRegulars?.whatsapp_a} hasVirtualTour={hasVirtualTour} />
    </>
  );
}
