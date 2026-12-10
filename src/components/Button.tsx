import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { ArrowRight, Loader2 } from "lucide-react";

/**
 * One button system for the whole site (2026-12 "Moroccan luxury" redesign).
 * Every button is a fully rounded pill.
 *
 *   primary   solid burgundy: the main conversion ("Request a B2B Proposal")
 *   secondary burgundy outline that fills burgundy on hover (sand outline on dark)
 *   whatsapp  zellige green fill (white on #1E6B52 is 6.5:1; WhatsApp's own
 *             #25D366 fails AA with white text)
 *   ghost     text link with an arrow
 *
 * Sizes sm / md / lg, every one at least 44px tall. Hover lifts 2px with a
 * shadow and slides the arrow (no movement for reduced-motion users). Focus
 * shows a 2px ring. <Button> also has disabled and loading states.
 */
type Variant = "primary" | "secondary" | "ghost" | "whatsapp";
/** "dark" for buttons on navy or over a photograph. */
type Tone = "light" | "dark";
type Size = "sm" | "md" | "lg";

const base =
  "group inline-flex items-center justify-center gap-2 rounded-full font-medium leading-none transition-[transform,box-shadow,background-color,border-color,color] duration-200 ease-out focus-visible:outline-2 focus-visible:outline-offset-3 disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 motion-safe:hover:-translate-y-0.5";

const sizes: Record<Size, string> = {
  sm: "min-h-11 px-4 text-sm",
  md: "min-h-12 px-6 text-[0.9375rem]",
  lg: "min-h-14 px-8 text-base",
};

const variants: Record<Variant, Record<Tone, string>> = {
  // white on burgundy 11.35:1, on burgundy-700 13.6:1 (btn-glow, globals.css)
  primary: {
    light: "btn-glow shine text-white focus-visible:outline-gold-700",
    dark: "btn-glow shine text-white ring-1 ring-gold/55 focus-visible:outline-gold",
  },
  secondary: {
    light: "border border-burgundy/35 text-burgundy hover:border-burgundy hover:bg-burgundy hover:text-white hover:shadow-raised focus-visible:outline-gold-700",
    dark: "border border-sand/60 bg-white/5 text-sand backdrop-blur-sm hover:border-sand hover:bg-sand hover:text-burgundy hover:shadow-raised focus-visible:outline-gold",
  },
  ghost: {
    light: "!px-1 text-burgundy underline-offset-4 hover:underline motion-safe:hover:translate-y-0 focus-visible:outline-gold-700",
    dark: "!px-1 text-sand underline-offset-4 hover:underline motion-safe:hover:translate-y-0 focus-visible:outline-gold",
  },
  whatsapp: {
    light: "bg-zellige text-white shadow-raised hover:bg-zellige-700 hover:shadow-lift focus-visible:outline-gold-700",
    dark: "bg-zellige text-white hover:bg-zellige-700 hover:shadow-lift focus-visible:outline-gold",
  },
};

export const buttonClasses = (variant: Variant = "primary", tone: Tone = "light", className = "", size: Size = "md") =>
  `${base} ${sizes[size]} ${variants[variant][tone]} ${className}`;

function Arrow() {
  return <ArrowRight aria-hidden="true" size={18} strokeWidth={1.75} className="arrow-slide" />;
}

type ButtonLinkProps = ComponentProps<typeof Link> & {
  variant?: Variant;
  tone?: Tone;
  size?: Size;
  /** Arrow after the label; on by default for ghost links. */
  arrow?: boolean;
  icon?: ReactNode;
  children: ReactNode;
};

export function ButtonLink({ variant = "primary", tone = "light", size = "md", arrow, icon, className = "", children, ...props }: ButtonLinkProps) {
  const external = typeof props.href === "string" && /^https?:/.test(props.href);
  return (
    <Link
      className={buttonClasses(variant, tone, className, size)}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...props}
    >
      {icon}
      <span>{children}</span>
      {(arrow ?? variant === "ghost") ? <Arrow /> : null}
    </Link>
  );
}

type ButtonProps = ComponentProps<"button"> & { variant?: Variant; tone?: Tone; size?: Size; arrow?: boolean; icon?: ReactNode; loading?: boolean };

export function Button({ variant = "primary", tone = "light", size = "md", arrow = false, icon, loading = false, className = "", children, disabled, ...props }: ButtonProps) {
  return (
    <button className={buttonClasses(variant, tone, className, size)} disabled={disabled || loading} aria-busy={loading || undefined} {...props}>
      {loading ? <Loader2 aria-hidden="true" size={18} className="animate-spin" /> : icon}
      <span>{children}</span>
      {arrow && !loading ? <Arrow /> : null}
    </button>
  );
}
