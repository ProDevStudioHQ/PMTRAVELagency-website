import Link from "next/link";
import { ArrowRight, CalendarDays, Check, Users } from "lucide-react";
import { Section } from "@/components/Section";
import { SectionHeading } from "@/components/SectionHeading";
import { SiteImage } from "@/components/SiteImage";
import { ArchFrame, Star8 } from "@/components/motifs";
import { ProgrammeFilter } from "@/components/home/ProgrammeFilter";
import { Reveal } from "@/components/motion/Reveal";
import { SAMPLE_PROGRAMMES, type SampleProgramme } from "@/content/sample-programmes";
import { RFQ_HREF } from "@/lib/company";
import { ProgrammeCard as CrmProgrammeCard } from "@/features/cms/ProgrammeCard";
import { getTours } from "@/lib/cms";
import type { ProgrammeSummary } from "@/types/cms";

/** How many programmes the home page shows. */
const HOME_COUNT = 6;

/** Up to six published CRM programmes, featured first, then most recently updated. */
function pickHomeProgrammes(tours: ProgrammeSummary[]): ProgrammeSummary[] {
  return [...tours]
    .sort((a, b) => Number(b.isFeatured) - Number(a.isFeatured) || String(b.updatedAt ?? "").localeCompare(String(a.updatedAt ?? "")))
    .slice(0, HOME_COUNT);
}

const nights = (n: number) => `${n} night${n === 1 ? "" : "s"}`;

/** One programme: the photo fills a horseshoe arch, then chip, facts, three highlights and the request button. */
function ProgrammeCard({ p }: { p: SampleProgramme }) {
  return (
    <article className="card-lift group flex h-full flex-col rounded-card border border-line bg-ivory p-3 shadow-raised">
      <ArchFrame className="aspect-[4/4.4]">
        <SiteImage imageKey={p.imageKey} fill sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw" className="card-img object-cover" />
      </ArchFrame>
      <div className="flex flex-1 flex-col px-3 pt-6 pb-3">
        <p className="inline-flex w-fit items-center gap-1.5 rounded-full border border-gold/60 bg-sand px-3 py-1 text-xs font-semibold tracking-[0.14em] text-gold-700 uppercase">
          <Star8 size={9} filled className="text-gold" />
          {p.name}
        </p>
        <h3 className="t-h3 mt-4 text-ink">
          <Link href={`/experiences/${p.slug}`} className="transition-colors hover:text-burgundy">
            {p.title}
          </Link>
        </h3>
        <p className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted">
          <span className="inline-flex items-center gap-1.5">
            <CalendarDays aria-hidden="true" size={16} className="text-burgundy" />
            {p.days} days / {nights(p.nights)}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Users aria-hidden="true" size={16} className="text-burgundy" />
            From {p.minPax} traveller{p.minPax === 1 ? "" : "s"}
          </span>
        </p>
        <ul className="mt-5 space-y-2.5 border-t border-line pt-5">
          {p.highlights.map((h) => (
            <li key={h} className="flex gap-2.5 text-[0.9375rem] leading-snug text-ink">
              <span aria-hidden="true" className="mt-px grid size-5 shrink-0 place-items-center rounded-full bg-burgundy/8 text-burgundy">
                <Check size={13} strokeWidth={2.25} />
              </span>
              {h}
            </li>
          ))}
        </ul>
        <div className="mt-auto pt-7">
          <Link
            href={`${RFQ_HREF}?product=${encodeURIComponent(`${p.name}: ${p.title}`)}`}
            className="btn-glow shine group/btn inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full px-5 text-sm font-medium text-white sm:w-auto"
          >
            Request this programme
            <ArrowRight aria-hidden="true" size={16} className="transition-transform group-hover/btn:translate-x-1 motion-reduce:transition-none" />
            <span className="sr-only">: {p.title}</span>
          </Link>
        </div>
      </div>
    </article>
  );
}

/**
 * Home: "Ready-to-sell programmes". Shows up to six of the agency's own
 * published CRM programmes (featured first), with filter chips by category and
 * a link to every programme. Only when the CRM has none, or cannot be reached,
 * does it fall back to the sample cards in src/content/sample-programmes.ts.
 */
export async function SampleProgrammes({ eyebrow, title }: { eyebrow?: string | null; title?: string | null }) {
  const tours = await getTours();
  const mine = tours?.length ? pickHomeProgrammes(tours) : [];

  return (
    <Section tone="sand" aria-labelledby="programmes">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <SectionHeading id="programmes" eyebrow={eyebrow ?? "Sample programmes"} title={title ?? "Ready-to-sell programmes by experience"}>
          Starting points your clients will love. Each one is adapted to your dates, group and budget, and costed at net rates.
        </SectionHeading>
        <Link href={mine.length ? "/tours" : "/experiences"} className="group inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-burgundy">
          {mine.length ? "All programmes" : "All experiences"} <ArrowRight aria-hidden="true" size={16} className="arrow-slide" />
        </Link>
      </div>

      {mine.length ? (
        <ProgrammeFilter
          allLabel="All programmes"
          categories={[...new Map(mine.map((p) => [p.category.slug, p.category.name])).entries()].map(([slug, name]) => ({ slug, name }))}
          items={mine.map((p, i) => ({
            key: `${p.section}:${p.slug}`,
            category: p.category.slug,
            node: (
              <Reveal className="h-full" delay={(i % 3) * 0.08}>
                <CrmProgrammeCard programme={p} sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw" />
              </Reveal>
            ),
          }))}
        />
      ) : (
        <ProgrammeFilter
          categories={SAMPLE_PROGRAMMES.map((p) => ({ slug: p.slug, name: p.name }))}
          items={SAMPLE_PROGRAMMES.map((p, i) => ({
            key: p.slug,
            category: p.slug,
            node: (
              <Reveal className="h-full" delay={(i % 3) * 0.08}>
                <ProgrammeCard p={p} />
              </Reveal>
            ),
          }))}
        />
      )}
    </Section>
  );
}
