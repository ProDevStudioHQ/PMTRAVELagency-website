"use client";

/**
 * Client Component: one testimonial at a time with previous / next buttons
 * and dots. It never moves on its own (WCAG 2.2.2), and the cross-fade is off
 * for reduced-motion users. Slides that are not shown are inert, so keyboard
 * and screen-reader users only meet the current quote.
 */
import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { CornerOrnament, Star8 } from "@/components/motifs";

export type Slide = { quote: string; author: string; placeholder?: boolean };

export function TestimonialSlider({ slides }: { slides: Slide[] }) {
  const [index, setIndex] = useState(0);
  const count = slides.length;
  const go = (delta: number) => setIndex((i) => (i + delta + count) % count);

  if (!count) return null;

  return (
    <div className="relative mx-auto max-w-4xl" role="region" aria-roledescription="carousel" aria-label="Partner testimonials">
      <div className="relative overflow-hidden rounded-[var(--radius-card-lg)] border border-line bg-sand shadow-raised">
        <CornerOrnament corner="tl" />
        <CornerOrnament corner="br" />
        {/* All slides share one grid cell and cross-fade (classes only: the CSP forbids style attributes, D2). */}
        <ul className="grid" aria-live="polite">
          {slides.map((s, i) => (
            <li
              key={i}
              className={`col-start-1 row-start-1 px-8 py-12 text-center transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none sm:px-16 sm:py-16 ${
                i === index ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-2 opacity-0"
              }`}
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${count}`}
              aria-hidden={i !== index}
              inert={i !== index}
            >
              <figure>
                <span aria-hidden="true" className="block font-display text-6xl leading-none text-gold">&ldquo;</span>
                {/* TODO(business): placeholders until a real partner approves a quote (src/content/home.ts). */}
                <blockquote className={`mx-auto mt-2 max-w-2xl font-display text-[clamp(1.375rem,2.6vw,1.875rem)] leading-snug ${s.placeholder ? "text-muted italic" : "text-ink"}`}>{s.quote}</blockquote>
                <figcaption className="mt-7 inline-flex items-center gap-3 text-sm font-medium tracking-[0.12em] text-muted uppercase">
                  <Star8 size={10} filled className="hidden text-gold sm:block" />
                  {s.author}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
      {count > 1 ? (
        <div className="mt-6 flex items-center justify-center gap-4">
          <button type="button" onClick={() => go(-1)} className="grid size-11 place-items-center rounded-full border border-gold/60 bg-ivory text-burgundy transition hover:border-burgundy hover:bg-burgundy hover:text-white">
            <ChevronLeft aria-hidden="true" size={20} />
            <span className="sr-only">Previous testimonial</span>
          </button>
          <div className="flex gap-1">
            {slides.map((_, i) => (
              <button key={i} type="button" onClick={() => setIndex(i)} aria-current={i === index} className="grid size-11 place-items-center">
                <span aria-hidden="true" className={`block h-2 rounded-full transition-all ${i === index ? "w-7 bg-burgundy" : "w-2 bg-ink/25"}`} />
                <span className="sr-only">Testimonial {i + 1}</span>
              </button>
            ))}
          </div>
          <button type="button" onClick={() => go(1)} className="grid size-11 place-items-center rounded-full border border-gold/60 bg-ivory text-burgundy transition hover:border-burgundy hover:bg-burgundy hover:text-white">
            <ChevronRight aria-hidden="true" size={20} />
            <span className="sr-only">Next testimonial</span>
          </button>
        </div>
      ) : null}
    </div>
  );
}
