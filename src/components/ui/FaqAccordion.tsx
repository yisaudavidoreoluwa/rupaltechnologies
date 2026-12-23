import React from "react";
import { ChevronDown } from "lucide-react";

export interface AccordionItem {
  question: string;
  answer: string;
}

interface FaqAccordionProps {
  heading?: string;
  headingId?: string;
  ariaLabel?: string;
  items: AccordionItem[];
}

export function FaqAccordion({
  heading,
  headingId = "faq-heading",
  ariaLabel = "Frequently asked questions",
  items,
}: FaqAccordionProps) {
  return (
    <section
      className="rupal-accordion"
      {...(heading ? { "aria-labelledby": headingId } : { "aria-label": ariaLabel })}
    >
      {heading && (
        <h2
          id={headingId}
          className="mb-4 text-center font-display text-3xl font-bold tracking-[-0.03em] text-ink sm:text-4xl"
        >
          {heading}
        </h2>
      )}
      {items.map((item) => (
        <details key={item.question}>
          <summary>
            <ChevronDown className="accordion-chevron" aria-hidden="true" />
            <span>{item.question}</span>
          </summary>
          <div className="pb-6 pl-8 pr-2 text-base leading-relaxed text-muted">
            <p>{item.answer}</p>
          </div>
        </details>
      ))}
    </section>
  );
}
