import { BadgeCheck, Building2, Clock, Headset, Languages, ShieldCheck } from "lucide-react";
import type { ReactNode } from "react";
import { COMPANY, CREDENTIALS } from "@/lib/company";

/**
 * Trust strip under the home hero: four facts in one row.
 *
 * TODO(business): the licence number comes from CREDENTIALS.licenceNumber
 * (src/lib/company.ts) and the insurance line from INSURANCE below. Each
 * appears only once supplied (never a guessed number or insurer); until then
 * the strip shows quote time and on-trip assistance in their place.
 */
const INSURANCE: string | null = null;

type Fact = { icon: ReactNode; label: string; value: string };

function Item({ icon, label, value }: Fact) {
  return (
    <li className="flex items-center gap-4 rounded-2xl border border-line bg-white px-5 py-4 shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
      <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-burgundy/8 text-burgundy">{icon}</span>
      <div className="min-w-0">
        <p className="text-[0.6875rem] font-semibold tracking-[0.14em] text-muted uppercase">{label}</p>
        <p className="mt-0.5 font-medium leading-snug text-ink">{value}</p>
      </div>
    </li>
  );
}

export function TrustStrip() {
  const icon = { "aria-hidden": true, size: 20, strokeWidth: 1.75 } as const;
  const facts: Fact[] = [
    CREDENTIALS.licenceNumber
      ? { icon: <BadgeCheck {...icon} />, label: "Licensed travel agency", value: `Licence no. ${CREDENTIALS.licenceNumber}` }
      : { icon: <Clock {...icon} />, label: "Fast proposals", value: "Quotes within 24h" },
    INSURANCE
      ? { icon: <ShieldCheck {...icon} />, label: "Insurance", value: INSURANCE }
      : { icon: <Headset {...icon} />, label: "On-trip support", value: "24/7 assistance" },
    { icon: <Building2 {...icon} />, label: "Local office", value: `${COMPANY.address.city}, ${COMPANY.address.country}` },
    { icon: <Languages {...icon} />, label: "Team languages", value: COMPANY.languageCodes },
  ];
  return (
    <section aria-label="Credentials" className="relative z-10 bg-sand">
      <ul className="mx-auto grid max-w-site gap-3 px-4 py-6 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:gap-4 lg:px-10">
        {facts.map((f) => (
          <Item key={f.label} {...f} />
        ))}
      </ul>
    </section>
  );
}
