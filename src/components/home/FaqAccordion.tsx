"use client";

/**
 * Client Component: accessible FAQ accordion (WAI-ARIA accordion pattern).
 * Each question is a button in a heading, with aria-expanded / aria-controls;
 * its answer is a labelled region. Height animates through grid rows
 * (globals.css .acc-panel), instant for reduced-motion users. Closed answers
 * stay in the HTML for search engines but are inert, so keyboard and screen
 * reader users skip them. Several can be open at once.
 */
import { useId, useState } from "react";
import { Plus } from "lucide-react";

export type FaqItem = { question: string; answer: string };

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  const base = useId();
  const [open, setOpen] = useState<Set<number>>(() => new Set([0]));
  const toggle = (i: number) =>
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });

  return (
    <div className="divide-y divide-line rounded-card border border-line bg-ivory px-6 shadow-raised sm:px-8">
      {items.map((f, i) => {
        const isOpen = open.has(i);
        const btn = `${base}-q${i}`;
        const panel = `${base}-a${i}`;
        return (
          <div key={f.question}>
            <h3>
              <button
                id={btn}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panel}
                onClick={() => toggle(i)}
                className="group flex min-h-16 w-full items-center justify-between gap-6 py-5 text-left"
              >
                <span className={`font-display text-lg leading-snug font-semibold transition-colors ${isOpen ? "text-burgundy" : "text-ink group-hover:text-burgundy"}`}>{f.question}</span>
                <span
                  aria-hidden="true"
                  className={`grid size-9 shrink-0 place-items-center rounded-full border transition-[transform,background-color,color,border-color] duration-300 motion-reduce:transition-none ${
                    isOpen ? "rotate-45 border-burgundy bg-burgundy text-white" : "border-gold text-burgundy"
                  }`}
                >
                  <Plus size={18} strokeWidth={1.75} />
                </span>
              </button>
            </h3>
            <div id={panel} role="region" aria-labelledby={btn} data-open={isOpen} inert={!isOpen} className="acc-panel motion-reduce:transition-none">
              <div>
                <p className="max-w-[62ch] pr-12 pb-6 text-[1.0625rem] leading-[1.65] text-muted">{f.answer}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
