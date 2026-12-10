import type { ReactNode } from "react";
import { Container } from "@/components/Container";
import { Breadcrumbs, type Crumb } from "@/components/Breadcrumbs";
import { SiteImage } from "@/components/SiteImage";
import { CmsImage } from "@/features/cms/CmsImage";
import { getPageOverride } from "@/lib/cms";
import { Eyebrow } from "@/components/motifs";

export { RevealWords } from "@/components/RevealWords";
import { RevealWords } from "@/components/RevealWords";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  standfirst?: ReactNode;
  /** Key into the image record. Ignored when `media` is given. */
  imageKey: string;
  /** A ready-made priority image (e.g. a CRM cover via CmsImage) in place of the record image. */
  media?: ReactNode;
  trail?: Crumb[];
  children?: ReactNode;
  /** Full viewport height (home). Inner pages use a shorter banner. */
  full?: boolean;
  below?: ReactNode;
  /** URL path the CRM override is keyed by (Website → Pages). Defaults to the last breadcrumb. */
  path?: string;
};

/**
 * Photographic hero. The image is the page's single priority (LCP) image and
 * slowly zooms (Ken Burns, transform only). The headline reveals word by word
 * in pure CSS, so it never waits for JavaScript.
 */
export async function PageHero({ eyebrow, title, standfirst, imageKey, media, trail, children, full = false, below, path }: PageHeroProps) {
  // Anything set in the CRM for this page wins; empty fields keep the page's own text.
  const o = await getPageOverride(path ?? trail?.at(-1)?.href);
  if (o?.eyebrow) eyebrow = o.eyebrow;
  if (o?.title) title = o.title;
  if (o?.subtitle) standfirst = o.subtitle;
  if (o?.heroImage) media = <CmsImage image={o.heroImage} fill priority sizes="100vw" className="object-cover" />;
  return (
    <section className={`on-dark surface-deep relative isolate overflow-hidden bg-midnight text-sand ${full ? "min-h-[100svh]" : "min-h-[70svh] lg:min-h-[78svh]"} flex flex-col`}>
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="ken-burns absolute inset-0">
          {media ?? <SiteImage imageKey={imageKey} fill priority sizes="100vw" className="object-cover" />}
        </div>
        {/* Warm overlay: deep ink for legibility, a burgundy wash from the text side. */}
        <div aria-hidden="true" className="absolute inset-0 bg-navy/35" />
        <div aria-hidden="true" className="absolute inset-0 bg-linear-to-r from-burgundy-900/70 via-burgundy-900/25 to-transparent" />
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-4/5 bg-linear-to-t from-navy via-navy/65 to-transparent" />
        <div aria-hidden="true" className="absolute inset-x-0 top-0 h-48 bg-linear-to-b from-navy/70 to-transparent" />
      </div>

      <Container className={`flex flex-1 flex-col pt-28 lg:pt-36 ${full ? "pb-12 lg:pb-16" : "pb-14 lg:pb-20"}`}>
        {trail ? <Breadcrumbs trail={trail} onDark /> : null}
        <div className="mt-auto max-w-4xl pt-12">
          <Eyebrow onDark className="fade-up">
            {eyebrow}
          </Eyebrow>
          <h1 className={`mt-6 text-sand ${full ? "t-hero" : "t-hero !text-[clamp(2.5rem,5vw,4.5rem)]"}`}>
            <RevealWords text={title} />
          </h1>
          {standfirst ? <div className="fade-up delay-1 mt-6 max-w-2xl text-lg leading-relaxed text-sand/85">{standfirst}</div> : null}
          {children ? <div className="fade-up delay-2 mt-9 flex flex-wrap gap-3">{children}</div> : null}
        </div>
        {below ? <div className="fade-up delay-3 mt-12">{below}</div> : null}
      </Container>
    </section>
  );
}
