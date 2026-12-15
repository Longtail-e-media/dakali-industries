import { getFaqs } from "@/lib/data";
import FaqAccordion from "@/components/faq/FaqAccordion";

export default async function NewsFaqSection() {
  const faqs = await getFaqs();
  if (!faqs.length) return null;

  return (
    <section className="border-b border-line py-[clamp(3rem,6vw,5rem)]">
      <div className="wrap grid grid-cols-[5fr_7fr] items-start gap-[clamp(2rem,5vw,4rem)] tab:grid-cols-[minmax(0,1fr)]">
        <div className="grid gap-8 sticky top-50">

          <div className="rounded-[18px] border border-line border-l-4 border-l-blue bg-tech p-6">
            <h3 className="text-xl text-ink">Need More Information or Technical Assistance?</h3>
            <p className="mt-2 text-muted">Have a specific product requirement or need help finding the right solution? Get in touch with our team for product information, technical guidance, and business inquiries.</p>
            <a className="btn line mt-5 inline-block" href="#footer-form">Discuss Your Requirements</a>
          </div>
        </div>
        {faqs.length > 0 && (
          <div>
            <h2 className="mb-5 border-t-[3px] border-blue pt-5 text-[clamp(1.8rem,4vw,2.4rem)] text-ink">Frequently Asked Questions (FAQs)</h2>
            <FaqAccordion items={faqs} />
          </div>
        )}
      </div>
    </section>
  );
}
