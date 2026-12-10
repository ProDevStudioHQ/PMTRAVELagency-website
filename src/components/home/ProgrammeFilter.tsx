"use client";

/**
 * Client Component: filter chips over server-rendered cards. The cards arrive
 * as ready-made nodes, so images and links stay server work; this only hides
 * the cards outside the chosen experience. Chips are toggle buttons
 * (aria-pressed), and a polite live region announces how many remain.
 */
import { useState, type ReactNode } from "react";

export type FilterItem = { key: string; category: string; node: ReactNode };

export function ProgrammeFilter({ items, categories, allLabel = "All experiences" }: { items: FilterItem[]; categories: { slug: string; name: string }[]; allLabel?: string }) {
  const [active, setActive] = useState<string | null>(null);
  const shown = items.filter((it) => !active || it.category === active);
  return (
    <>
      <div role="group" aria-label="Filter programmes by experience" className="mt-10 flex flex-wrap gap-2">
        <button type="button" className="chip" aria-pressed={active === null} onClick={() => setActive(null)}>
          {allLabel}
        </button>
        {categories.map((c) => (
          <button key={c.slug} type="button" className="chip" aria-pressed={active === c.slug} onClick={() => setActive(active === c.slug ? null : c.slug)}>
            {c.name}
          </button>
        ))}
      </div>
      <p aria-live="polite" className="sr-only">
        {shown.length} programme{shown.length === 1 ? "" : "s"} shown
      </p>
      <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((it) => (
          <li key={it.key} hidden={!!active && it.category !== active} className="h-full">
            {it.node}
          </li>
        ))}
      </ul>
    </>
  );
}
