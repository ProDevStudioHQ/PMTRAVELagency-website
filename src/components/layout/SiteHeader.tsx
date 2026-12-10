"use client";

/**
 * Client Component, because the header reacts to scroll (see-through over the
 * hero under a slim burgundy utility bar; after 40px the utility bar folds away
 * and the menu bar turns into a frosted ivory bar and shrinks from 76 to 64px), opens
 * dropdowns on hover/click/keyboard, marks the current page and runs the
 * full-screen mobile menu. Menus, buttons, the top bar and contact details
 * arrive as plain data props, built from the CRM's /site in the root layout.
 */
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, m } from "framer-motion";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { ArrowRight, ChevronDown, Menu } from "lucide-react";
import { Logo } from "@/components/layout/Logo";
import { buttonClasses } from "@/components/Button";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { NavAnchor } from "@/components/layout/NavAnchor";
import { AnnouncementStrip, TopBar } from "@/components/layout/TopBar";
import { PARTNER_HREF, RFQ_HREF } from "@/lib/company";
import { en } from "@/i18n/dictionaries/en";
import type { NavButton, NavEntry, NavLink, SiteContact } from "@/lib/site-layout";
import { Icon, isIconName } from "@/components/Icon";
import { Eyebrow, Star8 } from "@/components/motifs";
import type { SitePayload } from "@/types/cms";

type HeaderProps = {
  nav: NavEntry[];
  buttons: NavButton[];
  topBar: SitePayload["topBar"];
  contact: SiteContact;
  /** CRM logo for dark backgrounds (over the hero), if one is uploaded. */
  logo?: SitePayload["settings"]["logo"];
  /** CRM logo for light backgrounds (the frosted bar), if one is uploaded. */
  logoLight?: SitePayload["settings"]["logo"];
};

/** OUTLINE buttons appear from md, PRIMARY from sm; the mobile menu always lists both. */
export function navButtonClasses(button: NavButton, className: string, tone: "light" | "dark" = "dark") {
  return buttonClasses(button.style === "OUTLINE" ? "secondary" : "primary", tone, className);
}

/** Routes whose top is a light surface: the header starts solid there. */
const SOLID_ROUTES = new Set(["/partner-login", "/partner-login/reset"]);

const isActive = (pathname: string, href: string) => (href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`));

export function SiteHeader({ nav, buttons, topBar, contact, logo = null, logoLight = null }: HeaderProps) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  // Past the hero (about one screen): shows the mobile "Request a proposal" bar.
  const [pastHero, setPastHero] = useState(false);
  const [open, setOpen] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const navRef = useRef<HTMLElement>(null);
  const baseId = useId();

  // Scroll state: frosted and compact after 40px. The bar stays in view (sticky).
  useEffect(() => {
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const y = window.scrollY;
        setScrolled(y > 40);
        setPastHero(y > window.innerHeight * 0.8);
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  // Close everything on navigation (state adjusted during render, not in an effect).
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(null);
    setMobileOpen(false);
  }

  // Escape closes the dropdown and returns focus to its trigger; arrow keys move through it.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        const trigger = document.getElementById(`${baseId}-${open}-trigger`);
        setOpen(null);
        trigger?.focus();
        return;
      }
      // Up / Down move between the open panel's links (from the trigger too).
      if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
      const panel = document.getElementById(`${baseId}-${open}-panel`);
      const links = panel ? Array.from(panel.querySelectorAll<HTMLAnchorElement>("a[href]")) : [];
      if (!links.length) return;
      const trigger = document.getElementById(`${baseId}-${open}-trigger`);
      const at = links.indexOf(document.activeElement as HTMLAnchorElement);
      if (at === -1 && document.activeElement !== trigger) return;
      e.preventDefault();
      const next = at === -1 ? (e.key === "ArrowDown" ? 0 : links.length - 1) : (at + (e.key === "ArrowDown" ? 1 : -1) + links.length) % links.length;
      links[next]?.focus();
    };
    const onClick = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) setOpen(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, [open, baseId]);

  const hoverOpen = useCallback((id: string) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setOpen(id);
  }, []);
  const hoverClose = useCallback(() => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setOpen(null), 160);
  }, []);

  const solid = scrolled || open !== null || SOLID_ROUTES.has(pathname);
  const compact = scrolled;
  // Text and button colours for the two states: sand over the photograph, ink on the frosted bar.
  const linkIdle = solid ? "text-ink/80 hover:text-burgundy" : "text-sand/90 hover:text-white";
  const linkActive = solid ? "text-burgundy" : "text-white";

  return (
    <>
      <header
        className={`site-header fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,color] duration-300 ease-out motion-reduce:transition-none ${
          // Over the hero: see-through with a soft deep-ink fade for legibility. After 40px: frosted ivory (globals.css .is-solid).
          solid ? "is-solid text-ink" : "bg-linear-to-b from-navy/70 via-navy/30 to-transparent text-sand"
        }`}
      >
        {topBar.announcement ? <AnnouncementStrip announcement={topBar.announcement} collapsed={scrolled} /> : null}
        {topBar.enabled && topBar.items.length > 0 ? <TopBar items={topBar.items} collapsed={scrolled} /> : null}

        {/* Main bar: 76px over the hero, 64px once scrolled. */}
        <div
          className={`site-header-bar mx-auto flex max-w-site items-center justify-between gap-6 px-4 transition-[height] duration-300 ease-out motion-reduce:transition-none sm:px-6 lg:px-10 ${
            compact ? "h-16" : "h-[76px]"
          }`}
        >
          <Logo image={solid ? (logoLight ?? logo) : logo} onLight={solid} />

          <nav ref={navRef} aria-label="Main" className="hidden xl:block">
            <ul className="flex items-center gap-0.5">
              {nav.map((item) => {
                const active = item.menu ? item.menu.items.some((link) => isActive(pathname, link.href)) || isActive(pathname, item.href) : isActive(pathname, item.href);
                if (!item.menu) {
                  return (
                    <li key={item.id}>
                      <NavAnchor
                        href={item.href}
                        newTab={item.newTab}
                        aria-current={active ? "page" : undefined}
                        translate={item.id === "home" ? "no" : undefined}
                        className={`${item.id === "home" ? "notranslate " : ""}relative inline-flex min-h-11 items-center whitespace-nowrap px-2.5 text-[0.9375rem] transition-colors ${
                          active ? `${linkActive} after:absolute after:inset-x-3 after:bottom-1.5 after:h-px after:bg-gold` : linkIdle
                        }`}
                      >
                        {item.label}
                      </NavAnchor>
                    </li>
                  );
                }
                const isOpen = open === item.id;
                const panelId = `${baseId}-${item.id}-panel`;
                return (
                  <li key={item.id} className={item.menu.kind === "mega" ? "" : "relative"} onMouseEnter={() => hoverOpen(item.id)} onMouseLeave={hoverClose}>
                    <button
                      id={`${baseId}-${item.id}-trigger`}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpen(isOpen ? null : item.id)}
                      onKeyDown={(e) => {
                        if (e.key === "ArrowDown" && !isOpen) {
                          e.preventDefault();
                          setOpen(item.id);
                          // Land on the first link once the panel has rendered.
                          requestAnimationFrame(() => document.getElementById(panelId)?.querySelector<HTMLAnchorElement>("a[href]")?.focus());
                        }
                      }}
                      className={`relative inline-flex min-h-11 items-center gap-1 whitespace-nowrap px-2.5 text-[0.9375rem] transition-colors ${
                        active || isOpen ? linkActive : linkIdle
                      } ${item.emphasis ? "font-medium" : ""} ${active ? "after:absolute after:inset-x-3 after:bottom-1.5 after:h-px after:bg-gold" : ""}`}
                    >
                      {item.emphasis ? <Star8 size={9} filled className="mr-1 text-gold" /> : null}
                      {item.label}
                      <ChevronDown aria-hidden="true" size={15} className={`transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`} />
                    </button>
                    <AnimatePresence>
                      {isOpen ? (
                        <m.div
                          key="panel"
                          id={panelId}
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 8 }}
                          transition={{ duration: 0.2, ease: "easeOut" }}
                          onBlur={(e) => {
                            if (!e.currentTarget.parentElement?.contains(e.relatedTarget as Node)) setOpen(null);
                          }}
                          className={
                            item.menu.kind === "mega"
                              ? "surface-light absolute inset-x-0 top-full px-10 pt-2"
                              : "surface-light absolute top-full left-0 w-80 pt-2"
                          }
                        >
                          {item.menu.kind === "mega" ? (
                            <MegaPanel item={item} pathname={pathname} />
                          ) : (
                            <ListPanel item={item} pathname={pathname} />
                          )}
                        </m.div>
                      ) : null}
                    </AnimatePresence>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            {/* Visibility lives on wrappers: the button's own inline-flex would override `hidden`. */}
            {buttons.map((button) => (
              <span key={button.id} className={button.style === "OUTLINE" ? "hide-when-translated hidden md:contents" : "hidden sm:contents"}>
                <NavAnchor href={button.href} newTab={button.newTab} className={navButtonClasses(button, "min-h-11 whitespace-nowrap px-5 text-sm", solid ? "light" : "dark")}>
                  <span>{button.label}</span>
                </NavAnchor>
              </span>
            ))}
            <button
              type="button"
              className={`inline-flex size-11 items-center justify-center rounded-full border transition-colors xl:hidden ${solid ? "border-ink/20 hover:border-burgundy" : "border-sand/40 hover:border-sand"}`}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              onClick={() => setMobileOpen(true)}
            >
              <Menu aria-hidden="true" size={20} />
              <span className="sr-only">{en.nav.menu}</span>
            </button>
          </div>
        </div>
      </header>

      <MobileMenu nav={nav} buttons={buttons} contact={contact} logo={logoLight ?? logo} open={mobileOpen} onClose={() => setMobileOpen(false)} pathname={pathname} />

      {/* Phones and tablets: "Request a proposal" slides up once the hero is scrolled past (not on the quote page), left of the WhatsApp button. */}
      {pathname.startsWith(RFQ_HREF) ? null : (
        <div
          className={`fixed right-[5.25rem] bottom-4 left-4 z-40 transition-[transform,opacity] duration-300 ease-out motion-reduce:transition-none sm:right-[5.75rem] sm:left-6 lg:hidden ${
            pastHero && !mobileOpen ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-[150%] opacity-0"
          }`}
          inert={!pastHero || mobileOpen}
        >
          <Link href={RFQ_HREF} className="btn-glow shine group flex min-h-14 items-center justify-between gap-3 rounded-full pr-2 pl-6 text-[0.9375rem] font-medium text-white shadow-overlay">
            <span>Request a proposal</span>
            <span className="grid size-10 place-items-center rounded-full bg-white/15">
              <ArrowRight aria-hidden="true" size={18} className="arrow-slide" />
            </span>
          </Link>
        </div>
      )}
    </>
  );
}

/** One dropdown row: icon, title, one-line description; hover = sand + terracotta + arrow slide-in. */
function PanelLink({ link, pathname }: { link: NavLink; pathname: string }) {
  const current = isActive(pathname, link.href);
  return (
    <NavAnchor
      href={link.href}
      newTab={link.newTab}
      aria-current={current ? "page" : undefined}
      className="group/link flex items-start gap-3 rounded-2xl px-3 py-3 transition-colors duration-150 hover:bg-sand aria-[current=page]:bg-sand"
    >
      <span className="mt-0.5 grid size-9 shrink-0 place-items-center rounded-full border border-gold/50 text-burgundy transition-colors duration-150 group-hover/link:border-burgundy group-hover/link:bg-burgundy group-hover/link:text-white">
        {link.icon && isIconName(link.icon) ? <Icon name={link.icon} size={18} /> : <ArrowRight aria-hidden="true" size={16} />}
      </span>
      <span className="min-w-0 flex-1">
        <span className="flex items-center gap-1.5 text-[0.9375rem] font-medium transition-colors group-hover/link:text-burgundy group-aria-[current=page]/link:text-burgundy">
          {link.label}
          <ArrowRight aria-hidden="true" size={14} className="-translate-x-1 opacity-0 transition-all duration-150 group-hover/link:translate-x-0 group-hover/link:opacity-100 motion-reduce:transition-none" />
        </span>
        {link.blurb ? <span className="mt-0.5 block text-[0.8125rem] leading-snug text-muted">{link.blurb}</span> : null}
      </span>
    </NavAnchor>
  );
}

function ListPanel({ item, pathname }: { item: NavEntry; pathname: string }) {
  return (
    <div className="overflow-hidden rounded-[var(--radius-card-sm)] border border-line bg-ivory p-2 text-ink shadow-overlay">
      <ul>
        {item.menu!.items.map((link) => (
          <li key={link.href}>
            <PanelLink link={link} pathname={pathname} />
          </li>
        ))}
      </ul>
      {item.menu!.allLabel ? (
        <Link href={item.href} className="group mt-1 flex items-center justify-between border-t border-line px-4 pt-3 pb-2 text-sm font-medium text-burgundy">
          {item.menu!.allLabel}
          <ArrowRight aria-hidden="true" size={16} className="arrow-slide" />
        </Link>
      ) : null}
    </div>
  );
}

function MegaPanel({ item, pathname }: { item: NavEntry; pathname: string }) {
  return (
    <div className="mx-auto grid max-w-[calc(var(--container-site)-5rem)] grid-cols-12 gap-6 rounded-card border border-line bg-ivory p-6 text-ink shadow-overlay">
      <div className="col-span-8">
        <Eyebrow className="px-3">For travel professionals</Eyebrow>
        <ul className="mt-3 grid grid-cols-2 gap-1">
          {item.menu!.items.map((link) => (
            <li key={link.href}>
              <PanelLink link={link} pathname={pathname} />
            </li>
          ))}
        </ul>
        {item.menu!.allLabel ? (
          <Link href={item.href} className="group mt-3 inline-flex items-center gap-2 px-3 text-sm font-medium text-burgundy">
            {item.menu!.allLabel}
            <ArrowRight aria-hidden="true" size={16} className="arrow-slide" />
          </Link>
        ) : null}
      </div>
      {/* Featured card: the site's own photograph under a navy fade, with the two trade actions. */}
      <div className="on-dark group/feat relative col-span-4 flex min-h-80 flex-col justify-end overflow-hidden rounded-[var(--radius-card-sm)] bg-midnight p-6 text-sand">
        <div aria-hidden="true" className="mega-feature absolute inset-0 transition-transform duration-700 group-hover/feat:scale-105 motion-reduce:transition-none" />
        <div aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-navy via-navy/75 to-navy/10" />
        <div className="relative">
          <p className="eyebrow eyebrow-on-dark">Net rates · 24h quotes</p>
          <p className="t-h3 mt-3 text-sand">{en.cta.b2bQuote}</p>
          <p className="mt-2 text-sm text-sand/80">Send your brief. Receive a costed, day-by-day proposal at net rates.</p>
          <div className="mt-5 flex flex-col gap-2">
            <Link href={RFQ_HREF} className={buttonClasses("primary", "dark", "w-full", "sm")}>
              <span>{en.cta.b2bQuote}</span>
              <ArrowRight aria-hidden="true" size={18} className="arrow-slide" />
            </Link>
            <Link href={PARTNER_HREF} className={buttonClasses("secondary", "dark", "w-full", "sm")}>
              <span>{en.cta.partner}</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
