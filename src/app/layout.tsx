import { themeCss } from "@/lib/theme";
import type { Metadata, Viewport } from "next";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { FloatingWhatsApp, SiteFooter } from "@/components/layout/SiteFooter";
import { CookieBanner } from "@/components/layout/CookieBanner";
import { GoogleTranslate } from "@/components/layout/GoogleTranslate";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { JsonLd } from "@/components/JsonLd";
import { PreviewBanner } from "@/components/layout/PreviewBanner";
import { ChatButton } from "@/components/layout/ChatButton";
import { PageGallery } from "@/components/layout/PageGallery";
import { draftMode } from "next/headers";
import { getSite } from "@/lib/cms";
import { siteContact, toNavButtons, toNavEntries } from "@/lib/site-layout";
import { COMPANY, SITE_URL } from "@/lib/company";
import { organizationSchema, websiteSchema } from "@/lib/schema";
import { en } from "@/i18n/dictionaries/en";

/**
 * Headings: Fraunces (variable serif), plus italic for the one highlighted word per title. Self-hosted by next/font.
 * The optical-size (opsz) axis is loaded, so display sizes get the high-contrast cut automatically (+65KB of font).
 * The SOFT axis was measured at a further +118KB and left out for performance.
 */
const fraunces = Fraunces({
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz"],
  display: "swap",
  variable: "--font-fraunces",
});

/** Body and UI: Inter, variable. */
const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

/**
 * Safety net: every page is regenerated at least hourly even if a CRM webhook
 * (POST /api/revalidate) is missed. Pages with fresher data revalidate sooner.
 */
export const revalidate = 3600;

/** Defaults for pages without their own metadata; the values are edited in the CRM (settings.seo). */
export async function generateMetadata(): Promise<Metadata> {
  const { settings } = await getSite();
  const og = settings.seo.ogImage;
  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: settings.seo.title || "Morocco DMC for Travel Agencies & Tour Operators | PM Travel Agency",
      // The suffix rule in pageMetadata() and verify:data is measured against COMPANY.name.
      template: `%s | ${COMPANY.name}`,
    },
    description:
      settings.seo.description ||
      "Marrakech-based Morocco DMC and ground handler for travel agencies, tour operators, advisors and MICE planners. Net rates, white-label, 24/7 support.",
    applicationName: settings.siteName,
    openGraph: {
      type: "website",
      siteName: settings.siteName,
      locale: "en_GB",
      ...(og ? { images: [{ url: og.url, width: og.width || undefined, height: og.height || undefined, alt: og.alt }] } : {}),
    },
    twitter: { card: "summary_large_image" },
    robots: { index: true, follow: true },
    formatDetection: { telephone: false },
  };
}

export const viewport: Viewport = {
  themeColor: "#1a1411",
  width: "device-width",
  initialScale: 1,
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const site = await getSite();
  const contact = siteContact(site);
  const { isEnabled: preview } = await draftMode();
  return (
    <html lang="en" className={`${fraunces.variable} ${inter.variable}`}>
      <body id="top">
        {/* Website → Colours (CRM). Only whitelisted variables and #rrggbb values, see src/lib/theme.ts. */}
        {themeCss(site.theme) ? <style id="cms-theme" dangerouslySetInnerHTML={{ __html: themeCss(site.theme) }} /> : null}
        <a href="#main" className="skip-link">
          {en.nav.skip}
        </a>
        {preview ? <PreviewBanner /> : null}
        <MotionProvider>
          <SiteHeader nav={toNavEntries(site.nav.items)} buttons={toNavButtons(site.nav.buttons)} topBar={site.topBar} contact={contact} logo={site.settings.logoDark ?? site.settings.logo} logoLight={site.settings.logo ?? null} />
          <main id="main">
            {children}
            {/* Website → Images (CRM): extra photos added to this page. */}
            <PageGallery galleries={site.pageGalleries ?? {}} />
          </main>
          <SiteFooter site={site} />
          <ChatButton email={contact.emailB2b || COMPANY.email.b2b} whatsappHref={contact.whatsappHref} />
          <FloatingWhatsApp href={contact.whatsappHref} />
          <CookieBanner />
          <GoogleTranslate />
        </MotionProvider>
        <JsonLd data={organizationSchema()} />
        <JsonLd data={websiteSchema()} />
      </body>
    </html>
  );
}
