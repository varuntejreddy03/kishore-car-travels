import { faqs } from "../../data/site";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../ui/accordion";
import { SectionHeading } from "../shared/SectionHeading";

export function FaqSection() {
  return (
    <>
      <div aria-hidden="true" className="road-divider" />
      <section className="bg-cream">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20">
          <SectionHeading
            eyebrow="Good to know"
            title="Frequently asked questions"
            sub="Fares, tolls, night charges and cancellations — answered plainly before you book."
          />
          <Accordion
            type="single"
            collapsible
            className="mx-auto mt-10 w-full max-w-3xl space-y-3"
          >
            {faqs.map((faq, index) => (
              <AccordionItem
                key={faq.q}
                value={`faq-${index}`}
                className="rounded-2xl border bg-white px-5"
              >
                <AccordionTrigger className="text-left font-display text-base font-bold text-brand hover:no-underline">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-sm leading-relaxed text-muted">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>
    </>
  );
}
