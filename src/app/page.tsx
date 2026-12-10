import Link from "next/link";
import { ArrowRight, BadgeCheck } from "lucide-react";
import { cmsPageMetadata } from "@/lib/page-seo";
import { PageHero } from "@/components/PageHero";
import { ButtonLink } from "@/components/Button";
import { upgradeLabel } from "@/lib/site-layout";
import { Section } from "@/components/Section";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { Counter } from "@/components/motion/Counter";
import { ProcessTimeline } from "@/components/home/ProcessTimeline";
import { Icon, WhatsappIcon, isIconName, type IconName } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { CmsImage } from "@/features/cms/CmsImage";
import { COMPANY, CREDENTIALS, PARTNER_HREF, RFQ_HREF } from "@/lib/company";
import { siteContact } from "@/lib/site-layout";
import { getSite } from "@/lib/cms";
import { getSection, type ResolvedCard } from "@/lib/sections";
import { en } from "@/i18n/dictionaries/en";
import { SampleProgrammes } from "@/components/home/SampleProgrammes";
import { TestimonialSlider } from "@/components/home/TestimonialSlider";
import { TrustStrip } from "@/components/home/TrustStrip";
import { FaqAccordion } from "@/components/home/FaqAccordion";
import { SiteImage } from "@/components/SiteImage";
import { CornerOrnament, Eyebrow, StarDivider } from "@/components/motifs";
import { highlight } from "@/components/moroccan";
import { PARTNER_LOGOS, TESTIMONIALS } from "@/content/home";

export const generateMetadata = cmsPageMetadata({
  title: "Morocco DMC for Travel Agencies & Tour Operators | PM Travel Agency",
  absoluteTitle: true,
  description:
    "Marrakech DMC and ground handler for travel agencies, tour operators, advisors and MICE planners. Net rates, white-label service and 24/7 support in Morocco.",
  path: "/",
});

const iconOf = (c: ResolvedCard, fallback: IconName): IconName => (isIconName(c.icon) ? c.icon : fallback);

/** "24h" -> count up to 24 with suffix "h"; text without a number stays as typed. */
function Stat({ value }: { value: string }) {
  const m = /^(\D*?)(\d{1,6})(.*)$/.exec(value.trim());
  if (!m) return <>{value}</>;
  return <Counter value={Number(m[2])} prefix={m[1]} suffix={m[3]} />;
}

/** The three badges under the hero buttons. */
const HERO_BADGES = ["Net B2B rates", "White-label", "24h quotes"];

/** "5 languages" means the team, not the site (English only): say so even if the CRM card says otherwise. */
function languageCaption(title: string, body: string) {
  return /^\s*\d+\s*languages?\s*$/i.test(title) && !/team/i.test(body) ? `Team speaks ${COMPANY.languageCodes}` : body;
}

/** Three glass stat cards under the hero headline, each with a thin gold top rule. */
function HeroStats({ cards }: { cards: ResolvedCard[] }) {
  return (
    <ul className="grid max-w-3xl grid-cols-3 gap-3 sm:gap-4">
      {cards.slice(0, 3).map((c, i) => (
        <li key={`${c.title}-${i}`} className="glass relative overflow-hidden rounded-[var(--radius-card-sm)] px-4 py-4 before:absolute before:inset-x-5 before:top-0 before:h-px before:bg-linear-to-r before:from-transparent before:via-gold before:to-transparent sm:rounded-card sm:px-6 sm:py-5">
          {/* The unit after the number ("h", "+ pax", "languages") is set smaller so every card fits at 375px. */}
          <p className="font-display text-[clamp(1.625rem,3.4vw,2.5rem)] leading-none font-semibold text-sand [&_.tabular>span:last-child]:mt-1 [&_.tabular>span:last-child]:block [&_.tabular>span:last-child]:text-[0.5em] [&_.tabular>span:last-child]:font-medium sm:[&_.tabular>span:last-child]:mt-0 sm:[&_.tabular>span:last-child]:inline">
            <Stat value={c.title} />
            <span className="sr-only"> </span>
          </p>
          <p className="mt-2 text-xs leading-snug text-sand/75 sm:text-sm">{languageCaption(c.title, c.body)}</p>
        </li>
      ))}
    </ul>
  );
}

/*
 * Seven sections, each editable in the CRM (Website → Page sections) through
 * getSection(): built-in content in src/content/home-sections.ts with the CRM's
 * edits applied.
 */
export default async function HomePage() {
  const [hero, trust, who, benefits, services, process, programmes, proof, logos, faq] = await Promise.all([
    getSection("/", "hero"),
    getSection("/", "trust"),
    getSection("/", "who"),
    getSection("/", "benefits"),
    getSection("/", "services"),
    getSection("/", "process"),
    getSection("/", "programmes"),
    getSection("/", "proof"),
    getSection("/", "logos"),
    getSection("/", "faq"),
  ]);

  const whatsappHref = siteContact(await getSite()).whatsappHref;
  const testimonials = proof.hidden ? [] : proof.cards.filter((c) => c.title.trim());
  const logoCards = logos.hidden ? [] : logos.cards.filter((c) => c.image || c.title.trim());
  const faqs = faq.hidden ? [] : faq.cards.map((c) => ({ question: c.title, answer: c.body }));

  return (
    <>
      {/* 1. Hero: headline, two CTAs, three stats over the photograph */}
      <PageHero
        full
        path="/"
        eyebrow={hero.eyebrow ?? ""}
        title={hero.title ?? ""}
        imageKey="b1-marrakech-hero"
        standfirst={hero.intro ?? undefined}
        below={
          <>
            {/* Three trade promises under the buttons. */}
            <ul className="-mt-4 mb-8 flex flex-wrap gap-2" aria-label="What partners get">
              {HERO_BADGES.map((b) => (
                <li key={b} className="inline-flex items-center gap-1.5 rounded-full border border-gold/45 bg-navy/40 px-4 py-1.5 text-xs font-medium tracking-wide text-gold-300 uppercase backdrop-blur-sm">
                  <BadgeCheck aria-hidden="true" size={14} />
                  {b}
                </li>
              ))}
            </ul>
            {trust.hidden || !trust.cards.length ? null : <HeroStats cards={trust.cards} />}
          </>
        }
      >
        {hero.cards
          .filter((b) => b.href)
          .slice(0, 2)
          .map((b, i) => (
            <ButtonLink key={`${b.title}-${i}`} href={b.href!} tone="dark" variant={i === 0 ? undefined : "secondary"} arrow={i === 0}>
              {upgradeLabel(b.title ?? "")}
            </ButtonLink>
          ))}
      </PageHero>

      {/* Trust strip: licence, insurance, office, languages ([ADD REAL DATA] where not yet supplied). */}
      <TrustStrip />

      {/* 2. Built for the travel trade: bento grid, the first audience as a photo feature tile. */}
      {who.hidden ? null : (
        <Section tone="sand" aria-labelledby="who">
          <SectionHeading id="who" eyebrow={who.eyebrow ?? undefined} title={who.title ?? ""}>
            {who.intro}
          </SectionHeading>
          <ul className="bento mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
            {who.cards.map((c, i) => {
              const feature = i === 0 && bentoFits(who.cards.length);
              return (
                <Reveal as="li" key={`${c.title}-${i}`} delay={(i % 3) * 0.08} className={feature ? "bento-feature sm:col-span-2 lg:col-span-2" : ""}>
                  {feature ? <FeatureTile card={c} /> : <AudienceTile card={c} />}
                </Reveal>
              );
            })}
          </ul>
        </Section>
      )}

      {/* 3. Why partner with us: four glass cards on deep ink (the section's motif is its zellige pattern). */}
      {benefits.hidden ? null : (
        <Section tone="midnight" aria-labelledby="benefits" className="!bg-navy">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeading id="benefits" eyebrow={benefits.eyebrow ?? undefined} title={benefits.title ?? ""} onDark>
              {benefits.intro}
            </SectionHeading>
            <ButtonLink href={PARTNER_HREF} variant="secondary" tone="dark" arrow className="shrink-0">
              {en.cta.partner}
            </ButtonLink>
          </div>
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {benefits.cards.map((c, i) => (
              <Reveal as="li" key={`${c.title}-${i}`} delay={(i % 4) * 0.08} className="h-full">
                <div className="glass card-lift h-full rounded-card p-7">
                  <span className="grid size-12 place-items-center rounded-full border border-gold/50 text-gold">
                    <Icon name={iconOf(c, "shield-check")} />
                  </span>
                  <h3 className="mt-6 font-display text-[1.35rem] leading-snug font-semibold text-sand">{c.title}</h3>
                  {c.body ? <p className="mt-2 text-[1rem] leading-[1.65] text-sand/75">{c.body}</p> : null}
                </div>
              </Reveal>
            ))}
          </ul>
        </Section>
      )}

      {/* 4. DMC services: bento. The burgundy lead tile carries the heading; each service opens its anchor on the DMC services page. */}
      {services.hidden ? null : (
        <Section tone="white" aria-labelledby="services">
          <ul className="bento grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            <li className="bento-feature col-span-2">
              <div className="on-dark surface-deep relative flex h-full min-h-72 flex-col justify-between overflow-hidden rounded-[var(--radius-card-lg)] bg-burgundy p-8 text-sand shadow-raised sm:p-10">
                <CornerOrnament corner="tr" />
                <CornerOrnament corner="bl" />
                <div>
                  {services.eyebrow ? <Eyebrow onDark>{services.eyebrow}</Eyebrow> : null}
                  <h2 id="services" className="t-h2 mt-5 max-w-[16ch] text-sand">
                    {highlight(services.title ?? "")}
                  </h2>
                </div>
                <Link href="/b2b/dmc-services" className="group mt-8 inline-flex min-h-11 w-fit items-center gap-2 font-medium text-gold-300 hover:text-white">
                  Work With Our DMC <ArrowRight aria-hidden="true" size={18} className="arrow-slide" />
                </Link>
              </div>
            </li>
            {services.cards.map((c, i) => (
              <Reveal as="li" key={`${c.title}-${i}`} delay={(i % 4) * 0.06} className="h-full">
                <Link
                  href={c.href ?? RFQ_HREF}
                  className="card-lift group flex h-full min-h-36 flex-col justify-between gap-5 rounded-card border border-line bg-sand p-5 sm:p-6"
                >
                  <span className="grid size-12 shrink-0 place-items-center rounded-full border border-gold/60 text-burgundy transition-colors duration-300 group-hover:border-burgundy group-hover:bg-burgundy group-hover:text-white">
                    <Icon name={iconOf(c, "clipboard-check")} />
                  </span>
                  <span className="flex items-end justify-between gap-3">
                    <span className="font-medium leading-snug text-ink">{c.title}</span>
                    <ArrowRight aria-hidden="true" size={16} className="arrow-slide mb-1 hidden shrink-0 text-gold-700 sm:block" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </ul>
        </Section>
      )}

      {/* 5. How it works: four steps on a self-drawing timeline (the section's motif is the star divider). */}
      {process.hidden ? null : (
        <Section tone="sand-2" aria-labelledby="process" containerClassName="[--step-gap:var(--color-sand-2)]">
          <StarDivider className="mb-10" />
          <SectionHeading id="process" eyebrow={process.eyebrow ?? undefined} title={process.title ?? ""} align="center" />
          <ProcessTimeline steps={process.cards.map((c) => ({ title: c.title, body: c.body }))} />
          <div className="mt-14 flex justify-center">
            <ButtonLink href={RFQ_HREF} arrow>
              {en.cta.brief}
            </ButtonLink>
          </div>
        </Section>
      )}

      {/* Sample programmes: one card per experience, arch photos and filter chips (src/content/sample-programmes.ts) */}
      {programmes.hidden ? null : <SampleProgrammes eyebrow={programmes.eyebrow} title={programmes.title} />}

      {/* 6. Proof: testimonials and partner logos. Logos and quotes show only once real ones are added in the CRM. */}
      <Section tone="white" aria-labelledby="proof">
        <SectionHeading id="proof" eyebrow={proof.eyebrow ?? "Proof"} title={proof.title ?? "Trusted by travel professionals"} align="center">
          {proof.intro}
        </SectionHeading>

        {/* Testimonials: the CRM's (Website → Page sections → Proof), else the marked placeholders in src/content/home.ts. */}
        <div className="mt-12">
          <TestimonialSlider
            slides={
              testimonials.length
                ? testimonials.map((c) => ({ quote: c.title, author: c.body }))
                : TESTIMONIALS.map((t) => ({
                    // TODO(business): replace with real, approved partner quotes.
                    quote: t.placeholder ? "[ADD REAL DATA] Partner testimonial" : t.quote,
                    author: t.placeholder ? `[ADD REAL DATA] Name, role · ${t.companyType}` : `${t.name}, ${t.role}`,
                    placeholder: t.placeholder,
                  }))
            }
          />
        </div>

        {/* Partner logos: the CRM's (Website → Page sections → Logos), else grey placeholders. */}
        <ul className="mt-14 grid grid-cols-2 items-center gap-4 sm:grid-cols-3 lg:grid-cols-6" aria-label="Partners">
          {logoCards.length
            ? logoCards.map((c, i) => (
                <Reveal as="li" key={`${c.title}-${i}`} delay={(i % 6) * 0.05}>
                  <div className="relative grid h-20 place-items-center rounded-[var(--radius-card-sm)] border border-line bg-sand px-5 grayscale transition hover:border-gold hover:grayscale-0">
                    {c.image ? (
                      <div className="relative h-10 w-full">
                        <CmsImage image={{ ...c.image, alt: c.image.alt || c.title }} fill sizes="160px" className="object-contain" />
                      </div>
                    ) : (
                      <span className="text-sm font-medium text-muted">{c.title}</span>
                    )}
                  </div>
                </Reveal>
              ))
            : PARTNER_LOGOS.map((l, i) => (
                // TODO(business): replace with real partner logos once each partner approves.
                <Reveal as="li" key={l.name} delay={(i % 6) * 0.05}>
                  <div className="grid h-20 place-items-center rounded-[var(--radius-card-sm)] border border-dashed border-ink/15 bg-sand-2 px-5">
                    <span className="text-xs font-medium tracking-wide text-muted uppercase">{l.name}</span>
                  </div>
                </Reveal>
              ))}
        </ul>

        {CREDENTIALS.licenceNumber ? (
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <li className="flex items-center gap-4 rounded-card border border-gold/50 bg-sand p-6">
              <BadgeCheck aria-hidden="true" size={28} strokeWidth={1.5} className="shrink-0 text-gold-700" />
              <div>
                <p className="text-xs tracking-wide text-muted uppercase">Licensed travel agency</p>
                <p className="font-display text-lg font-semibold text-ink">Licence no. {CREDENTIALS.licenceNumber}</p>
              </div>
            </li>
          </ul>
        ) : null}
      </Section>

      {/* 7. Trade FAQ: accordion on sand. The one closing call to action is the footer's CTA band, right after it. */}
      {faqs.length ? (
        <Section tone="sand-2" aria-labelledby="final">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-5">
              <Eyebrow>{faq.eyebrow ?? "FAQ"}</Eyebrow>
              <h2 id="final" className="t-h2 mt-5 text-ink">
                {highlight(faq.title ?? "Questions from the trade")}
              </h2>
              {faq.intro ? <p className="mt-6 max-w-md text-lg leading-[1.65] text-muted">{faq.intro}</p> : null}
              <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="group mt-8 inline-flex min-h-11 items-center gap-2 font-medium text-burgundy">
                <WhatsappIcon size={18} />
                WhatsApp
                <ArrowRight aria-hidden="true" size={16} className="arrow-slide" />
              </a>
            </Reveal>
            <div className="lg:col-span-7">
              <FaqAccordion items={faqs} />
              <JsonLd
                data={{
                  "@context": "https://schema.org",
                  "@type": "FAQPage",
                  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })),
                }}
              />
            </div>
          </div>
        </Section>
      ) : null}
    </>
  );
}

/** The feature tile fills a 2x2 slot in a 3-column grid only when the cards then tile with no gaps. */
const bentoFits = (count: number) => count >= 3 && count % 3 === 0;

/** "Who we work with": one audience card (icon in a gold ring, title, line, link). */
function AudienceTile({ card: c }: { card: ResolvedCard }) {
  const inner = (
    <>
      <span className="grid size-12 place-items-center rounded-full border border-gold/60 text-burgundy transition-colors duration-300 group-hover:border-burgundy group-hover:bg-burgundy group-hover:text-white">
        <Icon name={iconOf(c, "users")} />
      </span>
      <h3 className="mt-6 font-display text-[1.375rem] leading-snug font-semibold text-ink">{c.title}</h3>
      {c.body ? <p className="mt-2 text-[1rem] leading-[1.65] text-muted">{c.body}</p> : null}
      {c.href ? (
        <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-medium text-burgundy">
          Learn more <ArrowRight aria-hidden="true" size={16} className="arrow-slide" />
        </span>
      ) : null}
    </>
  );
  const cls = "flex h-full flex-col rounded-card border border-line bg-ivory p-7 shadow-raised";
  return c.href ? (
    <Link href={c.href} className={`card-lift group ${cls}`}>
      {inner}
    </Link>
  ) : (
    <div className={cls}>{inner}</div>
  );
}

/** The bento feature: the first audience over a photograph, with gold corner ornaments. */
function FeatureTile({ card: c }: { card: ResolvedCard }) {
  const inner = (
    <>
      <div className="absolute inset-0 -z-10">
        <SiteImage imageKey="d6-dmc-riad-patio" fill sizes="(min-width: 1024px) 840px, 100vw" className="card-img object-cover" />
        <div aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-navy via-navy/55 to-navy/5" />
      </div>
      <CornerOrnament corner="tl" className="z-[3]" />
      <span className="grid size-12 place-items-center rounded-full border border-gold/60 text-gold backdrop-blur-sm">
        <Icon name={iconOf(c, "users")} />
      </span>
      <h3 className="mt-6 font-display text-[clamp(1.75rem,3vw,2.5rem)] leading-tight font-medium text-sand">{c.title}</h3>
      {c.body ? <p className="mt-3 max-w-md text-[1.0625rem] leading-[1.65] text-sand/85">{c.body}</p> : null}
      {c.href ? (
        <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-gold-300">
          Learn more <ArrowRight aria-hidden="true" size={16} className="arrow-slide" />
        </span>
      ) : null}
    </>
  );
  const cls = "on-dark relative isolate flex h-full min-h-96 flex-col justify-end overflow-hidden rounded-[var(--radius-card-lg)] bg-navy p-8 text-sand shadow-raised sm:p-10";
  return c.href ? (
    <Link href={c.href} className={`card-lift group ${cls}`}>
      {inner}
    </Link>
  ) : (
    <div className={cls}>{inner}</div>
  );
}
