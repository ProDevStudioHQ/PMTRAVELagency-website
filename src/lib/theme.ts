/**
 * Site colours set in the CRM (Website → Colours).
 *
 * The design reads every colour from CSS variables (src/styles/tokens.css @theme), so a
 * colour change is one variable. Only listed keys and #rrggbb values are ever
 * written into the page, so CRM data can never inject CSS.
 * No server-only import: unit-tested.
 */

export type ColorSlot = { key: string; label: string; hint: string; default: string };

/** Brand colours. Each sets the listed variables (aliases kept in step). */
export const PALETTE: (ColorSlot & { vars: string[] })[] = [
  { key: "primary", label: "Main colour (filled buttons)", hint: "Burgundy", default: "#6b1e2e", vars: ["burgundy", "terracotta-600", "red-600"] },
  { key: "brand", label: "Brand accent (icons, highlights)", hint: "Burgundy 500", default: "#8a2638", vars: ["burgundy-500", "terracotta"] },
  { key: "primaryDark", label: "Main colour, darker (hover, links)", hint: "Dark burgundy", default: "#561724", vars: ["burgundy-700", "terracotta-700"] },
  { key: "primaryLight", label: "Main colour on dark backgrounds", hint: "Light burgundy", default: "#e7b3bc", vars: ["burgundy-300", "terracotta-300"] },
  { key: "accent", label: "Accent (decoration)", hint: "Antique gold", default: "#c8a15a", vars: ["gold"] },
  { key: "accentDark", label: "Accent text on light backgrounds", hint: "Dark gold", default: "#7a5a1e", vars: ["gold-700"] },
  { key: "navy", label: "Deepest dark (hero overlay)", hint: "Deep ink", default: "#1a1411", vars: ["navy"] },
  { key: "dark", label: "Dark sections", hint: "Midnight ink", default: "#231b17", vars: ["indigo", "midnight", "red-900"] },
  { key: "dark2", label: "Dark sections, second shade", hint: "Ink 2", default: "#2f2520", vars: ["indigo-2", "midnight-2"] },
  { key: "footer", label: "Footer and top bar", hint: "Deep burgundy", default: "#3e0f1a", vars: ["burgundy-900"] },
  { key: "page", label: "Page background (also light text on dark)", hint: "Ivory sand", default: "#faf5ec", vars: ["sand", "paper", "red-050"] },
  { key: "page2", label: "Page background, second shade", hint: "Sand 2", default: "#f3eadb", vars: ["sand-2"] },
  { key: "card", label: "Card background", hint: "Ivory", default: "#fffdf8", vars: ["ivory", "paper-2"] },
  { key: "border", label: "Borders and lines", hint: "Line", default: "#e8dcc8", vars: ["clay", "line", "rule"] },
  { key: "text", label: "Main text", hint: "Ink", default: "#2a1f1a", vars: ["ink", "ink-900"] },
  { key: "muted", label: "Secondary text", hint: "Muted brown", default: "#6b5a4e", vars: ["muted", "ink-500"] },
  { key: "green", label: "Green (WhatsApp, B2B badges)", hint: "Zellige", default: "#1e6b52", vars: ["zellige", "whatsapp"] },
  { key: "blue", label: "Blue", hint: "Majorelle", default: "#1f4fa8", vars: ["majorelle"] },
];

/** Colours of one area only. Empty = the brand colours above. */
export const AREAS: ColorSlot[] = [
  { key: "topbarBg", label: "Top bar background", hint: "Deep burgundy", default: "#3e0f1a" },
  { key: "topbarText", label: "Top bar text", hint: "Sand", default: "#faf5ec" },
  { key: "headerBg", label: "Menu bar background (after scrolling)", hint: "Ivory sand", default: "#faf5ec" },
  { key: "headerText", label: "Menu bar text (after scrolling)", hint: "Ink", default: "#2a1f1a" },
  { key: "footerBg", label: "Footer background", hint: "Deep burgundy", default: "#3e0f1a" },
  { key: "footerText", label: "Footer text", hint: "Sand", default: "#faf5ec" },
];

export type ThemeData = { palette?: Record<string, string>; areas?: Record<string, string> };

const HEX = /^#[0-9a-f]{6}$/i;

/** WCAG relative luminance of a #rrggbb colour. */
function luminance(hex: string) {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r! + 0.7152 * g! + 0.0722 * b!;
}
const ok = (v: unknown): v is string => typeof v === "string" && HEX.test(v);

/** The <style> text for the CRM colours, or "" when nothing is set. */
export function themeCss(theme: ThemeData | null | undefined): string {
  if (!theme) return "";
  const root: string[] = [];
  for (const p of PALETTE) {
    const v = theme.palette?.[p.key];
    if (ok(v)) for (const name of p.vars) root.push(`--color-${name}:${v.toLowerCase()}`);
  }
  const a = (k: string) => (ok(theme.areas?.[k]) ? theme.areas![k]!.toLowerCase() : null);
  const rules: string[] = [];
  if (root.length) rules.push(`:root{${root.join(";")}}`);
  // Areas re-point the variables inside them, so every shade and hover follows.
  const topBg = a("topbarBg");
  const topText = a("topbarText");
  if (topBg) rules.push(`.site-topbar{background-color:${topBg}}`);
  // A background without a text colour (e.g. the earlier gold bar) gets ink or sand, whichever reads.
  const autoText = topBg && !topText ? (luminance(topBg) > 0.18 ? "#2a1f1a" : "#faf5ec") : null;
  if (autoText) rules.push(`.site-topbar>div{--color-sand:${autoText};--color-gold:${autoText};color:${autoText}}`);
  if (topText) rules.push(`.site-topbar>div{--color-sand:${topText};--color-gold:${topText};color:${topText}}`);
  // The menu bar is see-through over the hero and a frosted bar once scrolled (.is-solid): the areas colour the frosted bar.
  const headBg = a("headerBg");
  const headText = a("headerText");
  if (headBg) rules.push(`.site-header.is-solid{background-color:${headBg}e6}`);
  if (headText) rules.push(`.site-header.is-solid .site-header-bar{--color-ink:${headText};color:${headText}}`);
  const footBg = a("footerBg");
  const footText = a("footerText");
  if (footBg) rules.push(`.site-footer{--color-midnight:${footBg};--color-burgundy-900:${footBg};background-color:${footBg}}`);
  if (footText) rules.push(`.site-footer{--color-sand:${footText};color:${footText}}`);
  return rules.join("\n");
}
