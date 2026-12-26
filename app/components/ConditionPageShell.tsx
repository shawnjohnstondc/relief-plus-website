import type { ReactNode } from "react";
import Link from "next/link";
import PillarPageShell from "./PillarPageShell";
import type { PillarPageData } from "@/lib/pillar-pages";

export default function ConditionPageShell({ data, afterHero }: { data: PillarPageData; afterHero?: ReactNode }) {
  return (
    <PillarPageShell data={data} afterHero={afterHero}>
      <nav aria-label="Condition directory">
        <Link
          href="/conditions-we-treat"
          className="mx-auto my-5 block w-fit rounded-full border border-[#b08d3b]/40 bg-[#f7f5ef] px-5 py-3 text-xs font-semibold text-[#12233f] shadow-lg transition hover:border-[#b08d3b]"
        >
          View all conditions
        </Link>
      </nav>
    </PillarPageShell>
  );
}
