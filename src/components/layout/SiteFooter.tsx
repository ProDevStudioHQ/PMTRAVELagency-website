import type { ReactNode } from "react";
import { ArrowUp, Clock, Mail, MapPin, Phone, Plus } from "lucide-react";
import { ButtonLink, buttonClasses } from "@/components/Button";
import { Container } from "@/components/Container";
import {
  FacebookIcon,
  InstagramIcon,
  LinkedinIcon,
  PinterestIcon,
  TiktokIcon,
  WhatsappIcon,
  XIcon, TripadvisorIcon, ViatorIcon,
  YoutubeIcon,
} from "@/components/Icon";
import { Logo } from "@/components/layout/Logo";
import { NavAnchor } from "@/components/layout/NavAnchor";
import { Eyebrow } from "@/components/motifs";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { NEWSLETTER_FIELDS } from "@/components/forms/configs";
import { COMPANY, CREDENTIALS, RFQ_HREF } from "@/lib/company";
import { mailHref, safeHref, siteContact, splitHours, upgradeLabel } from "@/lib/site-layout";
import { en } from "@/i18n/dictionaries/en";
import type { Link as CmsLink, SitePayload, SocialLink } from "@/types/cms";

/** Footer links that survive the URL check. */
const usable = (links: CmsLink[]) =>
  links.flatMap((l) => {
    const href = safeHref(l.url);
    return href ? [{ href, label: upgradeLabel(l.label), newTab: l.openInNewTab }] : [];
  });

/** Footer link: light gold on hover with an underline that draws in (globals.css .u-link). */
const linkClass = "u-link transition-colors hover:text-gold-300";

function LinkList({ links }: { links: CmsLink[] }) {
  return (
    <ul className="space-y-1">
      {usable(links).map((link) => (
        <li key={link.href + link.label}>
          <NavAnchor href={link.href} newTab={link.newTab} className={`inline-flex min-h-9 items-center text-[0.9375rem] text-sand/75 ${linkClass}`}>
            {link.label}
          </NavAnchor>
        </li>
      ))}
    </ul>
  );
}

const heading = "font-sans text-xs font-medium tracking-[0.2em] text-gold uppercase";

/** A link column: an open list from lg, an accordion below it (native <details>, no JavaScript). */
function Column({ title, links }: { title: string; links: CmsLink[] }) {
  return (
    <div>
      <details className="group border-b border-sand/10 lg:hidden">
        <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between [&::-webkit-details-marker]:hidden">
          <h2 className={heading}>{title}</h2>
          <Plus aria-hidden="true" size={18} className="text-gold transition-transform duration-200 group-open:rotate-45" />
        </summary>
        <div className="pb-4">
          <LinkList links={links} />
        </div>
      </details>
      <div className="hidden lg:block">
        <h2 className={heading}>{title}</h2>
        <div className="mt-5">
          <LinkList links={links} />
        </div>
      </div>
    </div>
  );
}

/** Social icons: one quiet style (gold hairline ring, sand glyph; gold fill on hover) instead of brand colours. */
const SOCIAL: Record<SocialLink["platform"], { name: string; icon: ReactNode }> = {
  INSTAGRAM: { name: "Instagram", icon: <InstagramIcon size={20} /> },
  LINKEDIN: { name: "LinkedIn", icon: <LinkedinIcon size={18} /> },
  FACEBOOK: { name: "Facebook", icon: <FacebookIcon size={18} /> },
  YOUTUBE: { name: "YouTube", icon: <YoutubeIcon size={20} /> },
  TIKTOK: { name: "TikTok", icon: <TiktokIcon size={18} /> },
  PINTEREST: { name: "Pinterest", icon: <PinterestIcon size={18} /> },
  X: { name: "X", icon: <XIcon size={16} /> },
  TRIPADVISOR: { name: "Tripadvisor", icon: <TripadvisorIcon size={20} /> },
  VIATOR: { name: "Viator", icon: <ViatorIcon size={16} /> },
};

/** The CRM's copyright line, always with the current year and without the group name (shown next to it). */
function copyrightLine(text: string, year: number) {
  const clean = text.replace(/\s*by Prestige Majestic Projects & Events/i, "").trim();
  return /\b(19|20)\d{2}\b/.test(clean) ? clean.replace(/\b(19|20)\d{2}\b/, String(year)) : `© ${year} ${clean}`;
}

/** Link columns share the space beside the brand block evenly. */
const linkGridCols = (n: number) => (n >= 4 ? "lg:grid-cols-4" : n === 3 ? "lg:grid-cols-3" : n === 2 ? "lg:grid-cols-2" : "lg:grid-cols-1");

/** One contact card: icon tile, small label, then the details. */
function ContactCard({ icon, title, children }: { icon: ReactNode; title: string; children: ReactNode }) {
  return (
    <li className="flex h-full gap-4 rounded-2xl border border-sand/10 bg-white/[0.04] p-5 transition-colors duration-300 hover:border-gold/40 hover:bg-white/[0.07]">
      <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-gold/15 text-gold">{icon}</span>
      <div className="min-w-0 text-[0.9375rem] leading-relaxed text-sand/85">
        <h3 className="font-sans text-xs font-semibold tracking-[0.16em] text-gold uppercase">{title}</h3>
        <div className="mt-2 space-y-1">{children}</div>
      </div>
    </li>
  );
}

export function SiteFooter({ site }: { site: SitePayload }) {
  const { footer, settings } = site;
  const contact = siteContact(site);
  const mapsHref = safeHref(settings.googleMapsUrl) ?? COMPANY.mapsUrl;
  const socials = footer.socials.flatMap((s) => {
    const href = safeHref(s.url);
    return href ? [{ ...s, href }] : [];
  });
  const iconProps = { "aria-hidden": true, size: 18, strokeWidth: 1.5 } as const;
  const year = new Date().getFullYear();

  // Every CRM link column next to the brand block, four a row (a fifth wraps below).
  const columns = footer.columns;

  return (
    <footer className="site-footer on-dark surface-deep zellige-bg border-t border-gold/30 bg-burgundy-900 text-sand">
      {/* CTA band above the columns; hidden when the page already ends with its own .cta-band (globals.css). */}
      <div className="site-cta border-b border-sand/10">
        <Container className="grid gap-8 py-14 lg:grid-cols-12 lg:items-center lg:py-16">
          <div className="lg:col-span-7">
            <Eyebrow onDark>Work with us</Eyebrow>
            <h2 className="t-h2 mt-5 text-sand">
              Planning a group to Morocco? <em className="hl">Get a costed proposal in 24h.</em>
            </h2>
          </div>
          <div className="flex flex-wrap gap-3 lg:col-span-5 lg:justify-end">
            <ButtonLink href={RFQ_HREF} tone="dark" size="lg" arrow>
              {en.cta.b2bQuote}
            </ButtonLink>
            <a href={contact.whatsappHref} target="_blank" rel="noopener noreferrer" className={buttonClasses("whatsapp", "dark", "", "lg")}>
              <WhatsappIcon size={18} />
              <span>WhatsApp</span>
            </a>
          </div>
        </Container>
      </div>

      {/* Contact details: four separate cards (office, phone, email, hours). */}
      {footer.showContactBlock ? (
        <Container className="pt-14 lg:pt-16">
          <h2 className="sr-only">Contact</h2>
          <address className="notranslate not-italic" translate="no">
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1.35fr_1fr]">
              <ContactCard icon={<MapPin {...iconProps} />} title="Visit us">
                <p>{settings.address}</p>
                <a href={mapsHref} target="_blank" rel="noopener noreferrer" className={`inline-block text-sm font-medium text-gold ${linkClass}`}>
                  Open in Google Maps
                </a>
              </ContactCard>
              <ContactCard icon={<Phone {...iconProps} />} title="Call us">
                {contact.mobileDisplay ? (
                  <p>
                    <a href={contact.mobileHref} className={`font-medium text-sand ${linkClass}`}>
                      {contact.mobileDisplay}
                    </a>
                    <span className="block text-xs text-sand/55">Mobile / WhatsApp</span>
                  </p>
                ) : null}
                {contact.landlineDisplay ? (
                  <p>
                    <a href={contact.landlineHref} className={`font-medium text-sand ${linkClass}`}>
                      {contact.landlineDisplay}
                    </a>
                    <span className="block text-xs text-sand/55">Landline</span>
                  </p>
                ) : null}
              </ContactCard>
              <ContactCard icon={<Mail {...iconProps} />} title="Email us">
                <p>
                  <a href={mailHref(contact.emailB2b)} className={`font-medium text-sand [overflow-wrap:anywhere] ${linkClass}`}>
                    {contact.emailB2b}
                  </a>
                  <span className="block text-xs text-sand/55">B2B &amp; partners</span>
                </p>
                <p>
                  <a href={mailHref(contact.emailContact)} className={`text-sand/85 [overflow-wrap:anywhere] ${linkClass}`}>
                    {contact.emailContact}
                  </a>
                  <span className="block text-xs text-sand/55">General enquiries</span>
                </p>
              </ContactCard>
              <ContactCard icon={<Clock {...iconProps} />} title="Opening hours">
                {settings.openingHours ? (
                  <ul className="text-sm">
                    {splitHours(settings.openingHours).map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ul>
                ) : null}
                <a
                  href={contact.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 flex items-start gap-2 border-t border-sand/10 pt-3 text-sm font-medium text-[#4ade80] hover:text-[#86efac]"
                >
                  <span className="mt-0.5 shrink-0"><WhatsappIcon size={16} /></span>
                  <span>{COMPANY.emergencyLine}</span>
                </a>
              </ContactCard>
            </ul>
          </address>
        </Container>
      ) : null}

      {/* Brand and every link column */}
      <Container className="grid gap-10 pt-14 pb-10 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-4">
          <Logo image={settings.logoDark ?? settings.logo} />
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-sand/70">{footer.aboutText}</p>
          {socials.length > 0 ? (
            <ul className="mt-6 flex flex-wrap gap-3" aria-label="Social media">
              {socials.map((s) => (
                <li key={s.platform + s.href}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="grid size-11 place-items-center rounded-xl border border-sand/15 bg-white/[0.04] text-sand transition-[transform,background-color,color,border-color] duration-200 hover:-translate-y-0.5 hover:border-gold hover:bg-gold hover:text-burgundy-900 motion-reduce:transition-none"
                  >
                    {SOCIAL[s.platform].icon}
                    <span className="sr-only">{SOCIAL[s.platform].name}</span>
                  </a>
                </li>
              ))}
            </ul>
          ) : null}
          {/* TODO(business): shown once CREDENTIALS.licenceNumber is set in src/lib/company.ts. */}
          {CREDENTIALS.licenceNumber ? <p className="mt-6 text-xs text-sand/70">Licence no.: {CREDENTIALS.licenceNumber}</p> : null}
        </div>

        <div className={`grid gap-x-8 lg:col-span-8 lg:gap-y-10 ${linkGridCols(columns.length)}`}>
          {columns.map((column) => (
            <Column key={column.id} title={column.title} links={column.links} />
          ))}
        </div>
      </Container>

      {footer.newsletter.enabled ? (
        <Container className="pb-12">
          <div className="relative grid gap-6 rounded-2xl border border-sand/10 bg-white/[0.04] p-6 sm:p-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <h2 className="font-display text-2xl text-sand">Trade newsletter</h2>
              {footer.newsletter.text ? <p className="mt-2 text-sm text-sand/70">{footer.newsletter.text}</p> : null}
            </div>
            <div className="lg:col-span-7">
              <EnquiryForm
                kind="newsletter"
                fields={NEWSLETTER_FIELDS}
                submitLabel="Subscribe"
                successTitle="You're subscribed"
                successBody="Thank you. The next trade update will reach your inbox."
                idPrefix="footer-newsletter"
                compact
                onDark
              />
            </div>
          </div>
        </Container>
      ) : null}

      {/* Bottom row */}
      <div className="border-t border-sand/10">
        <Container className="flex flex-col gap-4 py-6 text-[0.8125rem] text-sand/65 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <span>{copyrightLine(footer.copyright, year)}</span>
            <span>Part of {COMPANY.parent}</span>
            <span className="flex flex-wrap items-center gap-x-3">
              {usable(footer.legalLinks).map((link, i) => (
                <span key={link.href} className="inline-flex items-center gap-3">
                  {i > 0 ? <span aria-hidden="true">·</span> : null}
                  <NavAnchor href={link.href} newTab={link.newTab} className={`inline-flex min-h-9 items-center ${linkClass}`}>
                    {link.label}
                  </NavAnchor>
                </span>
              ))}
            </span>
          </div>
          <a href="#top" className="inline-flex min-h-11 items-center gap-2 self-start rounded-full border border-sand/20 px-4 transition-colors hover:border-gold hover:text-sand sm:self-auto">
            <ArrowUp aria-hidden="true" size={16} />
            {en.nav.backToTop}
          </a>
        </Container>
      </div>
    </footer>
  );
}

export function FloatingWhatsApp({ href }: { href: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="wa-fab group fixed right-4 bottom-4 z-40 grid size-14 place-items-center rounded-full bg-[#25D366] text-white shadow-[0_10px_25px_-5px_rgba(37,211,102,0.55)] transition-[transform,background-color] hover:scale-105 hover:bg-[#1EBE5A] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#128C4A] motion-reduce:transition-none sm:right-6 sm:bottom-6"
    >
      <WhatsappIcon size={28} />
      {/* Tooltip on hover / keyboard focus (desktop); screen readers get the same words below. */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-full mr-3 hidden translate-x-1 rounded-full bg-navy px-4 py-2 text-sm font-medium whitespace-nowrap text-sand opacity-0 shadow-overlay transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100 lg:block"
      >
        Chat with our B2B team
      </span>
      <span className="sr-only">Chat with our B2B team on WhatsApp</span>
    </a>
  );
}
