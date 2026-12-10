"use client";

/**
 * Client Component: the partnership steps on a timeline. Horizontal from md
 * (a gold line draws across when scrolled into view), vertical on phones (the
 * line runs down beside the numbers). Numbers sit in burgundy discs with a
 * gold ring (globals.css .step-num). Transform only, no layout shift; static
 * for reduced-motion users.
 */
import { m, useReducedMotion } from "framer-motion";

type Step = { title: string; body: string };

export function ProcessTimeline({ steps, onDark = false }: { steps: readonly Step[]; onDark?: boolean }) {
  const reduce = useReducedMotion();
  const line = (vertical: boolean) =>
    reduce ? (
      <div className="h-full w-full bg-gold" />
    ) : (
      <m.div
        className={`h-full w-full bg-gold ${vertical ? "origin-top" : "origin-left"}`}
        initial={vertical ? { scaleY: 0 } : { scaleX: 0 }}
        whileInView={vertical ? { scaleY: 1 } : { scaleX: 1 }}
        viewport={{ once: true, margin: "0px 0px -80px 0px" }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      />
    );
  return (
    <div className="relative mt-14">
      {/* Horizontal line (md+), centred on the numbers. */}
      <div
        aria-hidden="true"
        className={`absolute top-7 hidden h-px md:block ${steps.length >= 4 ? "inset-x-[12.5%]" : "inset-x-[16.67%]"} ${onDark ? "bg-sand/15" : "bg-ink/10"}`}
      >
        {line(false)}
      </div>
      <ol className={`relative grid gap-10 md:gap-8 ${steps.length >= 4 ? "md:grid-cols-4" : "md:grid-cols-3"}`}>
        {steps.map((step, i) => (
          <m.li
            key={step.title}
            className="relative flex gap-6 md:flex-col md:items-center md:text-center"
            initial={reduce ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: "easeOut", delay: 0.1 + i * 0.12 }}
          >
            {/* Vertical connector to the next step (phones). */}
            {i < steps.length - 1 ? (
              <div aria-hidden="true" className={`absolute top-16 -bottom-8 left-7 w-px md:hidden ${onDark ? "bg-sand/15" : "bg-ink/10"}`}>
                {line(true)}
              </div>
            ) : null}
            <span className="step-num relative z-10 grid size-14 shrink-0 place-items-center rounded-full font-display text-xl font-medium">
              <span className="sr-only">Step </span>
              {i + 1}
            </span>
            <div className="pt-2 md:mt-5 md:pt-0">
              <h3 className={`t-h3 ${onDark ? "text-sand" : "text-ink"}`}>{step.title}</h3>
              <p className={`mt-2 max-w-xs text-[1rem] leading-[1.65] md:mx-auto ${onDark ? "text-sand/75" : "text-muted"}`}>{step.body}</p>
            </div>
          </m.li>
        ))}
      </ol>
    </div>
  );
}
