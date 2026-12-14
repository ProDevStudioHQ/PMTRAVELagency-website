import Link from "next/link";
import { ArrowRight, BadgeCheck } from "lucide-react";
import { Section } from "@/components/Section";
import { SectionHeading } from "@/components/SectionHeading";
import { ButtonLink } from "@/components/Button";
import { Icon } from "@/components/Icon";
import { Reveal } from "@/components/motion/Reveal";
import { HOME_AUDIENCES } from "@/content/b2b";
import { PARTNER_HREF, RFQ_HREF } from "@/lib/company";

/** The four kinds of trade partner shown, each linking to its B2B page. */
const TRADE_SLUGS = ["travel-agencies", "tour-operators", "travel-advisors", "mice"];

/** What a trade partner might ask us for on this experience: shown as "for example" lines, not as products. */
export type TradeExample = { who: string; request: string };

/**
 * Replaces the programme grid on an experience page: we work with the travel
 * trade only (agencies, tour operators, advisors, MICE planners), each with a
 * link to its page, plus a few example requests for this experience.
 */
export function TradeOnlyNote({ name, examples }: { name: string; examples: TradeExample[] }) {
  return (
    <Section tone="white" aria-labelledby="trade-only">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <SectionHeading id="trade-only" eyebrow="B2B only" title={`${name} for the travel trade`}>
            We do not sell to travellers. We work with travel agencies, tour operators, travel advisors and MICE planners: you sell to your
            clients under your own brand, and our Marrakech team designs and runs every service on the ground at net rates.
          </SectionHeading>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href={`${RFQ_HREF}?product=${encodeURIComponent(name)}`} arrow>
              Request a B2B proposal
            </ButtonLink>
            <ButtonLink href={PARTNER_HREF} variant="secondary">
              Become a B2B partner
            </ButtonLink>
          </div>
        </div>

        <div className="lg:col-span-7">
          <ul className="grid gap-4 sm:grid-cols-2">
            {HOME_AUDIENCES.filter((a) => TRADE_SLUGS.includes(a.slug)).map((a, i) => (
              <Reveal as="li" key={a.slug} delay={(i % 2) * 0.08} className="h-full">
                <Link
                  href={`/b2b/${a.slug}`}
                  className="group flex h-full flex-col rounded-2xl border border-line bg-white p-6 shadow-[0_1px_3px_rgba(40,20,20,0.06)] transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:border-burgundy/25 hover:shadow-[0_18px_40px_-18px_rgba(80,20,35,0.35)] motion-reduce:transition-none motion-reduce:hover:translate-y-0"
                >
                  <span className="grid size-11 place-items-center rounded-xl bg-burgundy/8 text-burgundy transition-colors duration-300 group-hover:bg-burgundy group-hover:text-white">
                    <Icon name={a.icon} />
                  </span>
                  <h3 className="mt-4 font-display text-xl font-semibold text-ink">{a.name}</h3>
                  <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-muted">{a.cardLine}</p>
                  <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-semibold text-burgundy">
                    Learn more <ArrowRight aria-hidden="true" size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>

      {examples.length ? (
        <div className="mt-14 rounded-3xl bg-sand p-6 sm:p-10">
          <h3 className="font-sans text-xs font-semibold tracking-[0.16em] text-burgundy uppercase">For example, partners ask us for</h3>
          <ul className="mt-6 grid gap-5 md:grid-cols-3">
            {examples.map((e) => (
              <li key={e.who + e.request} className="flex gap-3">
                <BadgeCheck aria-hidden="true" size={22} strokeWidth={1.75} className="mt-0.5 shrink-0 text-burgundy" />
                <p className="leading-relaxed text-ink">
                  <span className="font-semibold">{e.who}:</span> <span className="text-muted">{e.request}</span>
                </p>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </Section>
  );
}
