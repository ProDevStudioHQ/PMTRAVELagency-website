import { BadgeCheck, Building2, Languages, ShieldCheck } from "lucide-react";
import type { ReactNode } from "react";
import { COMPANY, CREDENTIALS } from "@/lib/company";

/**
 * Trust strip under the home hero: licence, insurance, office, languages.
 *
 * TODO(business): the licence number comes from CREDENTIALS.licenceNumber
 * (src/lib/company.ts) and the insurance line from INSURANCE below. Until
 * they are supplied the strip shows a visible [ADD REAL DATA] marker, never
 * a guessed number, certificate or insurer.
 */
const INSURANCE: string | null = null;

const PLACEHOLDER = "[ADD REAL DATA]";

function Item({ icon, label, value, placeholder = false }: { icon: ReactNode; label: string; value: string; placeholder?: boolean }) {
  return (
    <li className="flex items-center gap-4 py-5 lg:px-8 lg:first:pl-0 lg:last:pr-0">
      <span className="grid size-11 shrink-0 place-items-center rounded-full border border-gold/60 text-burgundy">{icon}</span>
      <div className="min-w-0">
        <p className="text-xs font-semibold tracking-[0.16em] text-muted uppercase">{label}</p>
        <p className={`mt-0.5 font-display text-[1.0625rem] leading-snug ${placeholder ? "text-muted italic" : "text-ink"}`}>{value}</p>
      </div>
    </li>
  );
}

export function TrustStrip() {
  const icon = { "aria-hidden": true, size: 20, strokeWidth: 1.5 } as const;
  return (
    <section aria-label="Credentials" className="border-b border-line bg-ivory">
      <ul className="mx-auto grid max-w-site divide-y divide-line px-4 sm:grid-cols-2 sm:divide-y-0 sm:px-6 lg:grid-cols-4 lg:divide-x lg:px-10">
        <Item
          icon={<BadgeCheck {...icon} />}
          label="Licensed travel agency"
          value={CREDENTIALS.licenceNumber ? `Licence no. ${CREDENTIALS.licenceNumber}` : `Licence no. ${PLACEHOLDER}`}
          placeholder={!CREDENTIALS.licenceNumber}
        />
        <Item icon={<ShieldCheck {...icon} />} label="Insurance" value={INSURANCE ?? PLACEHOLDER} placeholder={!INSURANCE} />
        <Item icon={<Building2 {...icon} />} label="Local office" value={`${COMPANY.address.city}, ${COMPANY.address.country}`} />
        <Item icon={<Languages {...icon} />} label="Team languages" value={COMPANY.languageCodes} />
      </ul>
    </section>
  );
}
