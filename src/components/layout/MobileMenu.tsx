"use client";

/**
 * Client Component: full-screen ivory sheet with large tap targets and
 * accordions (2026-12). Locks body
 * scroll, closes on Escape, traps nothing it does not need to (focus moves to
 * the close button on open and back to the opener on close).
 */
import { AnimatePresence, m } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, Phone, X } from "lucide-react";
import { Logo } from "@/components/layout/Logo";
import { WhatsappIcon } from "@/components/Icon";
import { buttonClasses } from "@/components/Button";
import { LanguageDropdown } from "@/components/layout/LanguageDropdown";
import { Star8, ZelligePattern } from "@/components/motifs";
import { NavAnchor } from "@/components/layout/NavAnchor";
import { en } from "@/i18n/dictionaries/en";
import type { NavButton, NavEntry, SiteContact } from "@/lib/site-layout";
import type { Image as CmsImageData } from "@/types/cms";

type Props = { nav: NavEntry[]; buttons: NavButton[]; contact: SiteContact; logo?: CmsImageData | null; open: boolean; onClose: () => void; pathname: string };

export function MobileMenu({ nav, buttons, contact, logo = null, open, onClose, pathname }: Props) {
  const [expanded, setExpanded] = useState<string | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const opener = document.activeElement as HTMLElement | null;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener("keydown", onKey);
      opener?.focus?.();
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open ? (
        <m.div key="backdrop" aria-hidden="true" onClick={onClose} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }} className="fixed inset-0 z-[59] bg-navy/40 xl:hidden" />
      ) : null}
      {open ? (
        <m.div
          key="drawer"
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 24 }}
          transition={{ type: "tween", duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="surface-light fixed inset-0 isolate z-[60] flex flex-col bg-sand text-ink xl:hidden"
        >
          <ZelligePattern tone="burgundy" />
          <div className="flex h-[76px] shrink-0 items-center justify-between border-b border-line px-4 sm:px-6">
            <Logo onClick={onClose} image={logo} onLight />
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              className="inline-flex size-12 items-center justify-center rounded-full border border-ink/20 transition-colors hover:border-burgundy hover:text-burgundy"
            >
              <m.span initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} transition={{ duration: 0.25, delay: 0.1 }} className="grid place-items-center">
                <X aria-hidden="true" size={20} />
              </m.span>
              <span className="sr-only">{en.nav.close}</span>
            </button>
          </div>

          <nav aria-label="Mobile" className="mx-auto w-full max-w-2xl flex-1 overflow-y-auto px-4 pt-4 pb-6 sm:px-6">
            <ul className="divide-y divide-line">
              {nav.map((item) => {
                if (!item.menu) {
                  return (
                    <li key={item.id}>
                      <NavAnchor
                        href={item.href}
                        newTab={item.newTab}
                        onClick={onClose}
                        aria-current={pathname === item.href ? "page" : undefined}
                        translate={item.id === "home" ? "no" : undefined}
                        className={`${item.id === "home" ? "notranslate " : ""}flex min-h-16 items-center font-display text-[1.75rem] transition-colors hover:text-burgundy aria-[current=page]:text-burgundy`}
                      >
                        {item.label}
                      </NavAnchor>
                    </li>
                  );
                }
                const isOpen = expanded === item.id;
                const panelId = `m-${item.id}`;
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setExpanded(isOpen ? null : item.id)}
                      className="flex min-h-16 w-full items-center justify-between text-left font-display text-[1.75rem] transition-colors hover:text-burgundy aria-expanded:text-burgundy"
                    >
                      <span className="flex items-center gap-2">
                        {item.label}
                        {item.emphasis ? (
                          <span className="inline-flex items-center gap-1 rounded-full bg-burgundy px-2.5 py-0.5 font-sans text-[0.6875rem] font-medium tracking-wide text-white">
                            <Star8 size={8} filled className="text-gold" />
                            TRADE
                          </span>
                        ) : null}
                      </span>
                      <ChevronDown aria-hidden="true" size={22} className={`text-gold-700 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`} />
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen ? (
                        <m.ul
                          id={panelId}
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25, ease: "easeOut" }}
                          className="overflow-hidden pb-3"
                        >
                          {[...item.menu.items, ...(item.menu.allLabel ? [{ href: item.href, label: item.menu.allLabel, newTab: false }] : [])].map((link) => (
                            <li key={link.href}>
                              <NavAnchor
                                href={link.href}
                                newTab={link.newTab}
                                onClick={onClose}
                                aria-current={pathname === link.href || pathname.startsWith(`${link.href}/`) ? "page" : undefined}
                                className="flex min-h-12 items-center border-l border-gold/40 pl-5 text-[1.0625rem] text-muted transition-colors hover:text-burgundy aria-[current=page]:border-burgundy aria-[current=page]:text-burgundy"
                              >
                                {link.label}
                              </NavAnchor>
                            </li>
                          ))}
                        </m.ul>
                      ) : null}
                    </AnimatePresence>
                  </li>
                );
              })}
            </ul>

            <LanguageDropdown className="mt-6 inline-block" align="left" up onLight />
          </nav>

          {/* Pinned to the bottom of the drawer: the CRM header buttons (primary first), then call and WhatsApp. */}
          <div className="grid shrink-0 gap-3 border-t border-line bg-sand-2/90 p-4 pb-[max(1rem,env(safe-area-inset-bottom))] sm:px-6">
            {buttons.length > 0 ? (
              <div className="grid gap-3 sm:grid-cols-2">
                {[...buttons]
                  .sort((a, b) => Number(a.style !== "PRIMARY") - Number(b.style !== "PRIMARY"))
                  .map((button) => (
                    <NavAnchor
                      key={button.id}
                      href={button.href}
                      newTab={button.newTab}
                      onClick={onClose}
                      className={buttonClasses(button.style === "OUTLINE" ? "secondary" : "primary", "light", "w-full")}
                    >
                      <span>{button.label}</span>
                    </NavAnchor>
                  ))}
              </div>
            ) : null}
            <div className="grid grid-cols-2 gap-3">
              <a href={contact.mobileHref} className={buttonClasses("secondary", "light", "w-full", "sm")}>
                <Phone aria-hidden="true" size={18} />
                <span>Call</span>
              </a>
              <a href={contact.whatsappHref} target="_blank" rel="noopener noreferrer" className={buttonClasses("whatsapp", "light", "w-full", "sm")}>
                <WhatsappIcon size={18} />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </m.div>
      ) : null}
    </AnimatePresence>
  );
}
