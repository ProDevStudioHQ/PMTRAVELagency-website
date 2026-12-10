import type { ReactNode } from "react";
import { Reveal } from "@/components/motion/Reveal";
import { highlight as withHighlight } from "@/components/moroccan";
import { Eyebrow } from "@/components/motifs";

type Props = {
  eyebrow?: string;
  title: ReactNode;
  children?: ReactNode;
  id?: string;
  align?: "left" | "center";
  onDark?: boolean;
  /** Heading level: h2 by default; h1 only for page heroes that render their own. */
  as?: "h2" | "h3";
  className?: string;
  /** Word to set in italic burgundy (gold on dark); defaults to the last word. false for none. */
  highlight?: string | false;
};

/**
 * Section header: a framed eyebrow (gold lines + 8-point star), a Fraunces
 * title with one italic accent word, and a left-aligned intro (centred only
 * for centred headers, where intros are one or two lines). Fades up once.
 */
export function SectionHeading({ eyebrow, title, children, id, align = "left", onDark = false, as: Tag = "h2", className = "", highlight }: Props) {
  const centered = align === "center";
  return (
    <Reveal className={`${centered ? "mx-auto text-center" : ""} max-w-3xl ${className}`}>
      {eyebrow ? (
        <Eyebrow align={align} onDark={onDark}>
          {eyebrow}
        </Eyebrow>
      ) : null}
      <Tag id={id} className={`t-h2 mt-5 ${onDark ? "text-sand" : "text-ink"}`}>
        {highlight === false ? title : withHighlight(title, highlight)}
      </Tag>
      {children ? (
        <div className={`mt-5 text-[1.0625rem] leading-[1.65] ${centered ? "mx-auto max-w-2xl" : "measure"} ${onDark ? "text-sand/80" : "text-muted"}`}>
          {children}
        </div>
      ) : null}
    </Reveal>
  );
}
