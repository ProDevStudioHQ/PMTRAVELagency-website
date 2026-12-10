import type { ReactNode } from "react";

/**
 * Moroccan motifs, modern cut (2026-12 redesign). All decorative, all
 * aria-hidden, all server-rendered SVG or CSS: no JavaScript, no inline
 * style attributes (CSP, decisions.md D2).
 *
 * Restraint rule: at most ONE motif per section (a divider, OR a pattern, OR
 * an arch, OR corner ornaments), so the page reads premium, not themed.
 */

/** The 8-point star (two overlapping squares), as a glyph that inherits colour. */
export function Star8({ size = 12, className = "", filled = false }: { size?: number; className?: string; filled?: boolean }) {
  if (filled) {
    return (
      <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" className={className} fill="currentColor">
        <path d="M12 1.5 15 5.2l4.4-.6-.6 4.4L22.5 12 18.8 15l.6 4.4-4.4-.6L12 22.5 9 18.8l-4.4.6.6-4.4L1.5 12 5.2 9l-.6-4.4 4.4.6z" />
      </svg>
    );
  }
  // Outlined: the khatam, two overlapping squares, with a small centre ring.
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinejoin="round">
      <rect x="5" y="5" width="14" height="14" />
      <rect x="5" y="5" width="14" height="14" transform="rotate(45 12 12)" />
      <circle cx="12" cy="12" r="2.5" />
    </svg>
  );
}

/**
 * Small uppercase label above a section title, framed by thin gold lines and
 * an 8-point star. Centred eyebrows get a line on both sides.
 */
export function Eyebrow({ children, align = "left", onDark = false, className = "" }: { children: ReactNode; align?: "left" | "center"; onDark?: boolean; className?: string }) {
  return (
    <p className={`eyebrow eyebrow-framed ${align === "center" ? "eyebrow-center" : ""} ${onDark ? "eyebrow-on-dark" : ""} ${className}`}>
      <Star8 size={11} filled className="eyebrow-star shrink-0" />
      <span>{children}</span>
    </p>
  );
}

/** Thin gold rule with an 8-point star in the middle: the divider between sections. */
export function StarDivider({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden="true" className={`flex items-center justify-center gap-4 text-gold ${className}`}>
      <span className="h-px w-full max-w-40 bg-linear-to-r from-transparent to-gold/70" />
      <span className="size-1 shrink-0 rotate-45 bg-gold/70" />
      <Star8 size={18} className="shrink-0" />
      <span className="size-1 shrink-0 rotate-45 bg-gold/70" />
      <span className="h-px w-full max-w-40 bg-linear-to-l from-transparent to-gold/70" />
    </div>
  );
}

/**
 * Horseshoe-arch image mask: the photograph fills the arch (no thick frame).
 * Give it an aspect ratio near 4:5 and put a `fill` image inside. `outline`
 * adds a gold hairline arch drawn just outside the photo.
 */
export function ArchFrame({ children, className = "", outline = false, fillClassName = "bg-clay" }: { children: ReactNode; className?: string; outline?: boolean; /** Placeholder colour inside the arch while the photo loads. */ fillClassName?: string }) {
  return (
    <div className={`relative ${className}`}>
      {outline ? (
        <svg aria-hidden="true" viewBox="0 0 100 125" preserveAspectRatio="none" fill="none" className="pointer-events-none absolute -inset-2 h-[calc(100%+1rem)] w-[calc(100%+1rem)] text-gold/70">
          <path d="M9 125V71.2A47 47 0 1 1 91 71.2V125" stroke="currentColor" strokeWidth="1" vectorEffect="non-scaling-stroke" />
        </svg>
      ) : null}
      <div className={`arch-horseshoe relative h-full w-full overflow-hidden ${fillClassName}`}>{children}</div>
    </div>
  );
}

/**
 * A very subtle tiled zellige background for a section (3–5% opacity). Place
 * inside a `relative isolate` parent. The tile itself is CSS (globals.css
 * .zellige-layer-*), so a pattern costs one empty layer. `tone` picks gold line work (dark
 * sections) or burgundy line work (light sections).
 */
export function ZelligePattern({ tone = "gold", className = "" }: { tone?: "gold" | "burgundy"; className?: string }) {
  return <div aria-hidden="true" className={`pointer-events-none absolute inset-0 -z-10 ${tone === "gold" ? "zellige-layer-gold" : "zellige-layer-burgundy"} ${className}`} />;
}

/**
 * Gold corner ornament: a stepped bracket with a small lozenge, set in a
 * card's corner. Put it in a `relative` card; use two (tl + br) at most.
 */
export function CornerOrnament({ corner = "tl", className = "" }: { corner?: "tl" | "tr" | "bl" | "br"; className?: string }) {
  const place = {
    tl: "top-3 left-3",
    tr: "top-3 right-3 rotate-90",
    br: "right-3 bottom-3 rotate-180",
    bl: "bottom-3 left-3 -rotate-90",
  }[corner];
  return (
    <svg aria-hidden="true" viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.2" className={`pointer-events-none absolute size-9 text-gold ${place} ${className}`}>
      <path d="M2 38V8a6 6 0 0 1 6-6h30" />
      <path d="M8 38V14a6 6 0 0 1 6-6h24" opacity="0.5" />
      <path d="m8 2 3 3-3 3-3-3z" fill="currentColor" stroke="none" />
    </svg>
  );
}
