import ContactDetail from "@/components/contact/ContactDetail";
import MapSection from "@/components/contact/MapSection";
import PageSchemas from "@/components/seo/PageSchemas";
import { getSiteRegulars } from "@/lib/data";
import { buildMetadata } from "@/lib/metadata";
import { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {
  return buildMetadata("contact", {}, "/contact-us");
}

export default async function Page() {
  const r = await getSiteRegulars();
  return (
    <>
      <PageSchemas slug="contact" />
      <section className="border-t-4 border-yellow bg-blue-deep py-12 text-white md:py-20">
        <div className="mx-auto max-w-7xl px-5">
          <h1 className="text-4xl md:text-5xl">Talk to our supply team</h1>
          <p className="mt-4 text-[1.15rem] text-[#e0f0fa]">
            One Headoffice and two warehouses supplying manufacturers across Nepal.
          </p>
        </div>
      </section>
      <section className="bg-tech py-12 md:py-20">
        <ContactDetail />
        <MapSection address={r?.fiscal_address} mapUrl={r?.location_map} linkUrl={r?.location_url} />
      </section>
    </>
  );
}
