import Link from "next/link";
import { ArrowRight, BadgeCheck, CheckCircle2, MapPin } from "lucide-react";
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
import { Eyebrow, StarDivider } from "@/components/motifs";
import { highlight } from "@/components/moroccan";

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

      {/* About PM Travel Agency: who we are, in a few lines, next to a photograph. */}
      <AboutIntro />

      {/* 2. Built for the travel trade: one uniform grid, three cards a row. */}
      {who.hidden ? null : (
        <Section tone="sand" aria-labelledby="who">
          <SectionHeading id="who" eyebrow={who.eyebrow ?? undefined} title={who.title ?? ""} align="center">
            {who.intro}
          </SectionHeading>
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {who.cards.map((c, i) => (
              <Reveal as="li" key={`${c.title}-${i}`} delay={(i % 3) * 0.08} className="h-full">
                <AudienceTile card={c} />
              </Reveal>
            ))}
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
                <div className="h-full rounded-2xl border border-white/10 bg-white/[0.04] p-7 transition-colors duration-300 hover:border-gold/50 hover:bg-white/[0.07]">
                  <span className="grid size-12 place-items-center rounded-xl bg-gold/15 text-gold">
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

      {/* 4. DMC services: heading, then one card per service, four a row; each opens its anchor on the DMC services page. */}
      {services.hidden ? null : (
        <Section tone="white" aria-labelledby="services">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeading id="services" eyebrow={services.eyebrow ?? undefined} title={services.title ?? ""} />
            <ButtonLink href="/b2b/dmc-services" variant="secondary" arrow className="shrink-0">
              Work With Our DMC
            </ButtonLink>
          </div>
          <ul className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
            {services.cards.map((c, i) => (
              <Reveal as="li" key={`${c.title}-${i}`} delay={(i % 4) * 0.06} className="h-full">
                <Link href={c.href ?? RFQ_HREF} className={`group ${CARD} flex h-full items-center gap-4 p-5`}>
                  <span className={ICON_TILE}>
                    <Icon name={iconOf(c, "clipboard-check")} />
                  </span>
                  <span className="flex-1 font-medium leading-snug text-ink">{c.title}</span>
                  <ArrowRight aria-hidden="true" size={18} className="shrink-0 text-muted transition-transform duration-300 group-hover:translate-x-1 group-hover:text-burgundy" />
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

      {/* 6. Proof: shown only once real testimonials or partner logos are added in the CRM (Website → Page sections). */}
      {testimonials.length || logoCards.length ? (
        <Section tone="white" aria-labelledby="proof">
          <SectionHeading id="proof" eyebrow={proof.eyebrow ?? "Proof"} title={proof.title ?? "Trusted by travel professionals"} align="center">
            {proof.intro}
          </SectionHeading>

          {testimonials.length ? (
            <div className="mt-12">
              <TestimonialSlider slides={testimonials.map((c) => ({ quote: c.title, author: c.body }))} />
            </div>
          ) : null}

          {logoCards.length ? (
            <ul className="mt-14 grid grid-cols-2 items-center gap-4 sm:grid-cols-3 lg:grid-cols-6" aria-label="Partners">
              {logoCards.map((c, i) => (
                <Reveal as="li" key={`${c.title}-${i}`} delay={(i % 6) * 0.05}>
                  <div className="relative grid h-20 place-items-center rounded-2xl border border-line bg-white px-5 grayscale transition hover:grayscale-0">
                    {c.image ? (
                      <div className="relative h-10 w-full">
                        <CmsImage image={{ ...c.image, alt: c.image.alt || c.title }} fill sizes="160px" className="object-contain" />
                      </div>
                    ) : (
                      <span className="text-sm font-medium text-muted">{c.title}</span>
                    )}
                  </div>
                </Reveal>
              ))}
            </ul>
          ) : null}

          {CREDENTIALS.licenceNumber ? (
            <p className="mt-12 flex items-center justify-center gap-2 text-sm text-muted">
              <BadgeCheck aria-hidden="true" size={18} className="text-burgundy" />
              Licensed travel agency · Licence no. {CREDENTIALS.licenceNumber}
            </p>
          ) : null}
        </Section>
      ) : null}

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
              <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="group mt-8 inline-flex min-h-11 items-center gap-2 rounded-full bg-[#25D366] px-5 font-medium text-white shadow-sm transition-colors hover:bg-[#1EBE5A]">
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

/** Shared look for the home page's light cards: white, rounded, hairline border, soft shadow that deepens on hover. */
const CARD =
  "rounded-2xl border border-line bg-white shadow-[0_1px_3px_rgba(40,20,20,0.06)] transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:border-burgundy/25 hover:shadow-[0_18px_40px_-18px_rgba(80,20,35,0.35)] motion-reduce:transition-none motion-reduce:hover:translate-y-0";
const ICON_TILE =
  "grid size-12 shrink-0 place-items-center rounded-xl bg-burgundy/8 text-burgundy transition-colors duration-300 group-hover:bg-burgundy group-hover:text-white";

/** "Who we work with": one audience card (icon tile, title, line, link). */
function AudienceTile({ card: c }: { card: ResolvedCard }) {
  const inner = (
    <>
      <span className={ICON_TILE}>
        <Icon name={iconOf(c, "users")} />
      </span>
      <h3 className="mt-5 font-display text-[1.375rem] leading-snug font-semibold text-ink">{c.title}</h3>
      {c.body ? <p className="mt-2 text-[0.975rem] leading-[1.65] text-muted">{c.body}</p> : null}
      {c.href ? (
        <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-semibold text-burgundy">
          Learn more <ArrowRight aria-hidden="true" size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
        </span>
      ) : null}
    </>
  );
  const cls = `${CARD} flex h-full flex-col p-7`;
  return c.href ? (
    <Link href={c.href} className={`group ${cls}`}>
      {inner}
    </Link>
  ) : (
    <div className={cls}>{inner}</div>
  );
}

/** What PM Travel Agency does, in four plain points (the same principles as the About page). */
const ABOUT_POINTS = [
  "Trade only: we work for agencies, operators and planners, never direct to travellers",
  "Operations run from our own office in Marrakech",
  "White-label by default: the client relationship stays yours",
  "Clear inclusions and written confirmations on every file",
];

/** About PM Travel Agency: photograph on one side, a short description and four points on the other. */
function AboutIntro() {
  return (
    <Section tone="white" aria-labelledby="about-intro">
      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <Reveal className="relative">
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl lg:aspect-[5/6] shadow-[0_30px_60px_-30px_rgba(60,15,26,0.5)]">
            <SiteImage imageKey="d6-dmc-riad-patio" fill sizes="(min-width: 1024px) 600px, 100vw" className="object-cover" />
          </div>
          <div className="absolute -bottom-6 left-6 flex items-center gap-3 rounded-2xl border border-line bg-white px-5 py-4 shadow-[0_18px_40px_-18px_rgba(60,15,26,0.45)] sm:left-8">
            <span className="grid size-10 place-items-center rounded-xl bg-burgundy text-white">
              <MapPin aria-hidden="true" size={20} />
            </span>
            <div>
              <p className="text-[0.6875rem] font-semibold tracking-[0.14em] text-muted uppercase">Based in</p>
              <p className="font-medium text-ink">
                {COMPANY.address.city}, {COMPANY.address.country}
              </p>
            </div>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <Eyebrow>About {COMPANY.name}</Eyebrow>
          <h2 id="about-intro" className="t-h2 mt-5 text-ink">
            {highlight("Your local team in Morocco", "team")}
          </h2>
          <p className="mt-6 text-lg leading-[1.7] text-muted">
            {COMPANY.name}, by {COMPANY.parent}, is a destination management company (DMC) based in Marrakech. We design, contract and
            operate Morocco programmes for travel agencies, tour operators, travel advisors and MICE planners.
          </p>
          <p className="mt-4 leading-[1.7] text-muted">
            From a couple on a private tour to groups and incentives, one team handles hotels, transfers, guides, excursions and events, at net
            rates and under your brand, with support from arrival to departure.
          </p>
          <ul className="mt-8 grid gap-3">
            {ABOUT_POINTS.map((p) => (
              <li key={p} className="flex items-start gap-3 text-ink">
                <CheckCircle2 aria-hidden="true" size={20} className="mt-0.5 shrink-0 text-burgundy" />
                <span>{p}</span>
              </li>
            ))}
          </ul>
          <div className="mt-10 flex flex-wrap gap-3">
            <ButtonLink href="/about" arrow>
              About us
            </ButtonLink>
            <ButtonLink href={RFQ_HREF} variant="secondary">
              {en.cta.brief}
            </ButtonLink>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
